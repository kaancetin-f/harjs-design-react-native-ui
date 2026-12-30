import React from "react";
import { Image, Text, View } from "react-native";
import type { StyleProp, TextStyle, ViewStyle } from "react-native";
import type IProps from "./IProps";
import { radius } from "../../../assets/tokens/primitives";
import { toImageSource } from "../../../libs/infrastructure/shared/IMAGE";
import TextContent, { hasContent } from "../../../libs/infrastructure/shared/TextContent";
import { useTones } from "../../../libs/infrastructure/shared/TONES";
import { cardColors, toToneName } from "./helpers";
import useStyles, { CARD_IMAGE } from "./styles";

const Card: React.FC<IProps> = ({
  children,
  title,
  actions,
  variant = "outlined",
  color = "gray",
  status,
  border = { radius: "12" },
  image,
  style,
  ...attributes
}) => {
  // hooks
  const styles = useStyles();
  const tones = useTones();

  // variables
  const imagePosition = image?.position ?? "top";
  const overlay = Boolean(image) && imagePosition === "overlay";
  const side = Boolean(image) && (imagePosition === "start" || imagePosition === "end");
  const onDark = variant === "filled" || overlay;

  // refs
  const _cardStyle: StyleProp<ViewStyle>[] = [
    styles.root,
    { borderRadius: radius[border.radius] },
    cardColors(variant, tones.color[toToneName(color)], styles.surface),
  ];
  if (variant === "dashed") _cardStyle.push(styles.dashed);
  if (overlay) _cardStyle.push(styles.overlayRoot, { minHeight: image?.height ?? CARD_IMAGE.overlay });
  if (side) _cardStyle.push(imagePosition === "end" ? styles.sideEndRoot : styles.sideRoot);
  _cardStyle.push(style);

  const _imageStyle: StyleProp<ViewStyle>[] = [styles.image];
  if (overlay) _imageStyle.push(styles.fill);
  else if (side) _imageStyle.push({ width: image?.width ?? CARD_IMAGE.side, height: image?.height });
  else _imageStyle.push({ height: image?.height ?? CARD_IMAGE.top });

  const _titleStyle: StyleProp<TextStyle>[] = [styles.title, onDark ? { color: styles.onDark } : undefined];
  const _textStyle: StyleProp<TextStyle>[] = [styles.text, onDark ? { color: styles.onDark } : undefined];
  const _statusInset = status ? styles.withStatus : undefined;

  return (
    <View {...attributes} style={_cardStyle}>
      {image ? (
        <View style={_imageStyle}>
          <Image
            source={toImageSource(image.src)}
            alt={image.alt}
            resizeMode={image.fit ?? "cover"}
            style={[styles.fill as object, { width: "100%", height: "100%" }]}
          />
          {overlay ? <View style={[styles.fill, { backgroundImage: styles.overlay }]} /> : null}
        </View>
      ) : null}

      <View style={side ? styles.body : undefined}>
        {title ? (
          <View style={[styles.header, _statusInset]}>
            <Text accessibilityRole="header" style={_titleStyle}>
              {title}
            </Text>
            {actions ? <View style={styles.actions}>{actions}</View> : null}
          </View>
        ) : null}
        {hasContent(children) ? (
          <View style={[styles.content, title ? styles.afterTitle : undefined, _statusInset]}>
            <TextContent style={_textStyle}>{children}</TextContent>
          </View>
        ) : null}
      </View>
      {status ? <View aria-hidden style={[styles.statusBar, { backgroundColor: styles.statusColor[status] }]} /> : null}
    </View>
  );
};

Card.displayName = "Card";
export default Card;
