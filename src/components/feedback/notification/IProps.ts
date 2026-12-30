import type { NotificationDirection, NotificationStatus } from "./types";

export type NotificationItem = {
  id: string;
  title: string;
  message?: string;
  status: NotificationStatus;
  pending: boolean;
  /** Kapanma süresi (ms); 0 ise açık kalır. */
  duration: number;
  createdAt: number;
  /** Sürenin başladığı an; pencere değişip yeniden çizilince zaman çizgisi kaldığı yerden sürer. */
  startedAt: number;
};

interface IProps {
  items: NotificationItem[];
  direction: NotificationDirection;
  onClose: (id: string) => void;
  onPause: (paused: boolean) => void;
  config?: { locale?: Intl.LocalesArgument };
}

export default IProps;
