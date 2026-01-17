'use client'

import { Button } from "@/components/ui/button"

interface MyButtonProps {
    children: React.ReactNode
}
const MyButton = ({children}: MyButtonProps) => {
    return (
        <Button variant={"destructive"} onClick={() => alert("button clicked")}>{children}</Button>

    )
}

export default MyButton
