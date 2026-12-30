import React from "react";
import type { ReactNode } from "react";
import { Text } from "react-native";
import type { StyleProp, TextProps, TextStyle } from "react-native";

type TextContentProps = { children?: ReactNode; style?: StyleProp<TextStyle> } & Omit<TextProps, "children" | "style">;

const isText = (node: ReactNode) => typeof node === "string" || typeof node === "number";

/** 0 geçerli bir içeriktir; yalnız React'in render etmediği değerler boş sayılır. */
export const hasContent = (node: ReactNode) => node != null && typeof node !== "boolean" && node !== "";

/** Fragment içindeki metin de sarılabilsin diye parçalar düz listeye açılır. */
const flatten = (children: ReactNode): ReactNode[] =>
  React.Children.toArray(children).flatMap((child) =>
    React.isValidElement<{ children?: ReactNode }>(child) && child.type === React.Fragment
      ? flatten(child.props.children)
      : [child],
  );

/**
 * React Native metni yalnız <Text> içinde kabul eder. Yan yana gelen metin ve sayı çocukları tek bir <Text>
 * içine alır, diğer çocukları olduğu gibi bırakır.
 */
const TextContent: React.FC<TextContentProps> = ({ children, style, ...attributes }) => {
  // variables
  const groups: ReactNode[][] = [];
  flatten(children).forEach((child) => {
    const last = groups[groups.length - 1];
    if (isText(child) && last && isText(last[0])) last.push(child);
    else groups.push([child]);
  });

  return (
    <>
      {groups.map((group, index) =>
        isText(group[0]) ? (
          <Text key={`text-${index}`} {...attributes} style={style}>
            {group.join("")}
          </Text>
        ) : (
          group[0]
        ),
      )}
    </>
  );
};

TextContent.displayName = "TextContent";
export default TextContent;
