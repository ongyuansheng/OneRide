import { useTheme } from "@/theme/theme-provider";
import type { LucideIcon } from "lucide-react-native";
import { ActivityIndicator, Pressable, Text } from "react-native";

type ButtonProps = {
  label: string;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "large" | "small";
  icon?: LucideIcon;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
};

const containerClasses = {
  primary: "active:bg-accent-pressed bg-accent",
  secondary: "active:bg-pressed bg-subtle",
  ghost: "active:bg-accent-subtle",
};

const labelClasses = {
  primary: "text-fg-on-accent",
  secondary: "text-fg",
  ghost: "text-fg-accent",
};

const sizeClasses = {
  large: {
    container: "h-[52px] rounded-md px-2xl",
    label: "text-label-button font-sans-bold",
    icon: 20,
  },
  small: {
    container: "h-[36px] rounded-sm px-lg",
    label: "text-label-chip font-sans-semibold",
    icon: 16,
  },
};

const iconColorTokens = {
  primary: "text/on-accent",
  secondary: "text/primary",
  ghost: "text/accent",
} as const;

export function Button({
  label,
  onPress,
  variant = "primary",
  size = "large",
  disabled = false,
  icon: Icon,
  loading = false,
  fullWidth = false,
}: ButtonProps) {
  const labelColor = disabled ? "text-fg-disabled" : labelClasses[variant];
  const containerColor =
    disabled && variant === "primary"
      ? "bg-accent-disabled"
      : containerClasses[variant];
  const { colors } = useTheme();
  const iconColorToken = disabled ? "text/disabled" : iconColorTokens[variant];
  const iconColor = colors[iconColorToken];
  return (
    <Pressable
      className={` flex-row items-center justify-center ${containerColor} ${sizeClasses[size]["container"]} gap-sm ${fullWidth ? "self-stretch" : null}}`}
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      hitSlop={size === "small" ? 4 : undefined}
    >
      {loading ? (
        <ActivityIndicator color={iconColor} size={sizeClasses[size]["icon"]} />
      ) : null}
      {Icon && !loading ? (
        <Icon size={sizeClasses[size]["icon"]} color={iconColor} />
      ) : null}
      <Text className={`${labelColor} ${sizeClasses[size]["label"]}`}>
        {label}
      </Text>
    </Pressable>
  );
}
