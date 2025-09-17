"use client"

import React from "react"
import { cn } from "../../lib" 

type ButtonColor = "default" | "primary" | "secondary" | "success" | "warning" | "danger"
type NormalSizes = "xs" | "sm" | "md" | "lg" | "xl"
type ButtonVariants = "solid" | "faded" | "bordered" | "light" | "flat" | "ghost" | "shadow"
type SpinnerSizes = "sm" | "md" | "lg" | undefined

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    isDisabled?: boolean
    loading?: boolean
    spinnerColor?: ButtonColor
    spinnerSize?: SpinnerSizes
    startContent?: React.ReactNode
    endContent?: React.ReactNode
    color?: ButtonColor
    size?: NormalSizes
    variant?: ButtonVariants
    bordered?: boolean
}

const Button: React.FC<ButtonProps> = ({
    type = "button",
    isDisabled = false,
    onClick,
    loading = false,
    spinnerColor = "default",
    spinnerSize = "sm",
    children,
    startContent,
    endContent,
    color = "primary",
    size = "md",
    variant = "solid",
    bordered = false,
    className,
    ...rest
}) => {

    const colorClasses = {
        default: "bg-gray-200 text-gray-900",
        primary: "bg-blue-600 text-white",
        secondary: "bg-gray-600 text-white",
        success: "bg-green-600 text-white",
        warning: "bg-yellow-400 text-white",
        danger: "bg-red-600 text-white",
    }

    const sizeClasses = {
        xs: "px-2 py-1 text-xs",
        sm: "px-3 py-1.5 text-xs",
        md: "px-4 py-2 text-xs",
        lg: "px-5 py-3 text-xs",
        xl: "px-6 py-4 text-xl",
    }

    const variantClasses = {
        solid: "",
        faded: "bg-opacity-70",
        bordered: bordered ? "border border-current" : "",
        light: "bg-white text-gray-900",
        flat: "shadow-none",
        ghost: "bg-transparent border border-gray-300",
        shadow: "shadow-lg",
    }

    return (
        <button
            type={type}
            disabled={isDisabled || loading}
            onClick={onClick}
            className={cn(
                "cursor-pointer flex items-center justify-center gap-2 rounded-md font-medium transition-all duration-200",
                colorClasses[color],
                sizeClasses[size],
                variantClasses[variant],
                (isDisabled || loading) && "opacity-50 cursor-not-allowed",
                className
            )}
            {...rest}>
                <>
                    {startContent && <span className="mr-2">{startContent}</span>}
                    {children}
                    {endContent && <span className="ml-2">{endContent}</span>}
                </>
        </button>
    )
}

export default Button
