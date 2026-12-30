import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { AccessibilityInfo, Platform } from "react-native";
import type IButtonProps from "../../../../components/form/button/IProps";
import Notification from "../../../../components/feedback/notification";
import { normalizeStatus } from "../../../../components/feedback/notification/helpers";
import type { NotificationItem } from "../../../../components/feedback/notification/IProps";
import type { NotificationDirection, NotificationStatus } from "../../../../components/feedback/notification/types";
import PopupConfirm from "../../../../components/feedback/popup-confirm";
import LayerSlot from "../../../infrastructure/shared/overlay/LayerSlot";
import { LayerContext } from "../../../infrastructure/shared/overlay/stack";

export type NotificationCommand = {
  op: "push" | "update" | "dismiss";
  id: string;
  title?: string;
  message?: string;
  status?: NotificationStatus | number;
  duration?: number;
  pending?: boolean;
};

export type PopupButtonConfig = { okay?: IButtonProps; cancel?: IButtonProps };

export type ConfirmAskPayload = {
  title: string;
  message?: string;
  /** Status name, HTTP status code, or `save` / `delete`. */
  status: NotificationStatus | "save" | "delete" | number;
  buttons?: PopupButtonConfig | null;
};

type NotificationContextValue = {
  dispatchToast: (command: NotificationCommand) => void;
  defaultDuration: number;
  askConfirm: (payload: ConfirmAskPayload) => Promise<boolean>;
  closeConfirm: () => void;
};

const NotificationContext = createContext<NotificationContextValue | null>(null);

export const useNotificationContext = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error("useNotification and useConfirm must be used within a NotificationProvider");
  return context;
};

type NotificationProviderProps = {
  children: ReactNode;
  /** Edge the notifications stack on; left and right matter on tablets. @default "bottom-left" */
  direction?: NotificationDirection;
  /** Milliseconds before a notification closes; `0` keeps it open. @default 3000 */
  duration?: number;
  /** Language of the button texts. @default "tr" */
  locale?: Intl.LocalesArgument;
};

const NotificationProvider: React.FC<NotificationProviderProps> = ({
  children,
  direction = "bottom-left",
  duration = 3000,
  locale,
}) => {
  // refs
  const _confirmResolver = useRef<((value: boolean) => void) | null>(null);
  const _timers = useRef(new Map<string, { timeout?: ReturnType<typeof setTimeout>; endsAt: number; left?: number }>());

  const _paused = useRef(false);

  // states
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [confirm, setConfirm] = useState<ConfirmAskPayload & { open: boolean }>({
    open: false,
    title: "",
    status: "information",
  });

  // hooks
  const parentLayers = useContext(LayerContext);

  // methods
  const remove = useCallback((id: string) => {
    clearTimeout(_timers.current.get(id)?.timeout);
    _timers.current.delete(id);
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const schedule = useCallback(
    (id: string, delay: number) => {
      clearTimeout(_timers.current.get(id)?.timeout);
      _timers.current.delete(id);
      if (delay <= 0 || !Number.isFinite(delay)) return;
      // Süreler durmuşken gelen bildirim de bekler
      if (_paused.current) {
        _timers.current.set(id, { endsAt: Date.now() + delay, left: delay });
        return;
      }
      _timers.current.set(id, {
        timeout: setTimeout(() => remove(id), delay),
        endsAt: Date.now() + delay,
      });
    },
    [remove],
  );

  const dispatchToast = useCallback(
    (command: NotificationCommand) => {
      if (command.op === "dismiss") {
        remove(command.id);
        return;
      }

      const next = {
        id: command.id,
        title: command.title ?? "",
        message: command.message,
        status: normalizeStatus(command.status ?? "information"),
        pending: Boolean(command.pending),
        duration: command.duration ?? 0,
        startedAt: Date.now(),
      };
      setItems((current) => {
        const existing = current.find((item) => item.id === command.id);
        if (!existing) return [...current, { ...next, createdAt: next.startedAt }];
        return current.map((item) => (item === existing ? { ...next, createdAt: existing.createdAt } : item));
      });
      schedule(command.id, next.duration);
      // Android canlı bölgeyi kendisi okur; iOS'ta duyurmak gerekir
      if (Platform.OS === "ios") {
        AccessibilityInfo.announceForAccessibility([next.title, next.message].filter(Boolean).join(". "));
      }
    },
    [remove, schedule],
  );

  // Kullanıcı bildirimleri okurken süreleri durur
  const handlePause = useCallback(
    (paused: boolean) => {
      _paused.current = paused;
      new Map(_timers.current).forEach((timer, id) => {
        if (paused) {
          if (timer.left !== undefined) return;
          clearTimeout(timer.timeout);
          timer.left = timer.endsAt - Date.now();
        } else if (timer.left !== undefined) {
          schedule(id, Math.max(timer.left, 1));
        }
      });
    },
    [schedule],
  );

  const settleConfirm = useCallback((value: boolean) => {
    _confirmResolver.current?.(value);
    _confirmResolver.current = null;
    setConfirm((current) => ({ ...current, open: false }));
  }, []);

  const askConfirm = useCallback((payload: ConfirmAskPayload) => {
    // Üst üste sorulursa önceki soru "hayır" ile kapanır
    _confirmResolver.current?.(false);
    setConfirm({ ...payload, open: true });
    return new Promise<boolean>((resolve) => {
      _confirmResolver.current = resolve;
    });
  }, []);

  const closeConfirm = useCallback(() => settleConfirm(false), [settleConfirm]);

  // useEffects
  useEffect(() => {
    const timers = _timers.current;
    return () => timers.forEach(({ timeout }) => clearTimeout(timeout));
  }, []);

  // variables
  const value = useMemo(
    () => ({ dispatchToast, defaultDuration: duration, askConfirm, closeConfirm }),
    [askConfirm, closeConfirm, dispatchToast, duration],
  );
  const layers = useMemo(
    () => ({
      ...parentLayers,
      confirm: (
        <PopupConfirm
          title={confirm.title}
          message={confirm.message}
          status={confirm.status}
          isOpen={confirm.open}
          buttons={confirm.buttons}
          onConfirm={settleConfirm}
          config={{ locale }}
        />
      ),
      toast: (
        <Notification
          items={items}
          direction={direction}
          onClose={remove}
          onPause={handlePause}
          config={{ locale }}
        />
      ),
    }),
    [parentLayers, confirm, settleConfirm, items, direction, remove, handlePause, locale],
  );

  return (
    <NotificationContext.Provider value={value}>
      <LayerContext.Provider value={layers}>
        {children}
        <LayerSlot only={["confirm", "toast"]} />
      </LayerContext.Provider>
    </NotificationContext.Provider>
  );
};

NotificationProvider.displayName = "NotificationProvider";

export { NotificationContext, NotificationProvider };
export type { NotificationProviderProps };
