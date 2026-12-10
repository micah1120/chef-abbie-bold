import * as React from "react"

const Image = React.forwardRef(
  (
    {
      src,
      fittingType = "fill",
      originWidth,
      originHeight,
      focalPointX,
      focalPointY,
      quality,
      photoGrade = true,
      className,
      alt = "",
      ...props
    },
    ref,
  ) => {
    const fitCls = fittingType === "fit" ? "object-contain" : "object-cover"
    const gradeCls = photoGrade ? "photo-rustic" : ""
    const aspectRatio =
      originWidth && originHeight ? `${originWidth} / ${originHeight}` : undefined
    const objectPosition =
      typeof focalPointX === "number" && typeof focalPointY === "number"
        ? `${focalPointX * 100}% ${focalPointY * 100}%`
        : undefined

    return (
      <img
        ref={ref}
        src={src}
        alt={alt}
        className={`${fitCls} ${gradeCls} ${className || ""}`}
        style={{ aspectRatio, objectPosition, ...props.style }}
        {...props}
      />
    )
  },
)
Image.displayName = "Image"

export { Image }
