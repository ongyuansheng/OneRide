import { Pressable, Text } from "react-native"

type ButtonProps = {
    label: string
}

export function Button({ label }: ButtonProps) {
    return <Pressable className="bg-accent h-[52px] w-[102px] flex-row items-center justify-center radius-md">
        <Text className="text-fg-on-accent text-label-button font-sans-bold">{label}</Text>
    </Pressable>
}