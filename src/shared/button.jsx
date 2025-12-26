import React from "react";
import { Icon } from "@iconify/react";


const Button = ({
  text,
  onClick,
  disabled = false,
  loading = false,
  className = "",
  imgSrc,
  imgWidth,
  imgHeight,
  imgAlt = "",
  icon,
  iconClass = "",
  iconPosition = "right",
  iconWidth,
  iconHeight,
  type = "button",
  ariaLabel,
  ...props
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
  type={type}
  onClick={onClick}
  disabled={disabled || loading}
  className={`flex items-center justify-center gap-2 ${className}`}
  aria-label={ariaLabel}
  {...props}
>
  {loading ? (
    <Icon
      icon="line-md:loading-twotone-loop" 
      width={iconWidth} height={iconHeight}
      className={`h-6 w-6 ${iconClass}`}
    />
  ) : (
    <>
      {icon && iconPosition === "left" && (
        <Icon icon={icon} width={iconWidth} height={iconHeight} className={`h-8 w-8 ${iconClass}`} />
      )}

      {text && <span>{text}</span>}

      
      {icon && iconPosition === "right" && (
        <Icon icon={icon} width={iconWidth} height={iconHeight} className={`h-8 w-8 ${iconClass}`} />
      )}

      
      {imgSrc && (
        <img
          src={imgSrc}
          alt={imgAlt}
          width={imgWidth}
          height={imgHeight}
          className={`object-contain ${iconClass}`}
        />
      )}
    </>
  )}
</button>

  );
};

export default Button;