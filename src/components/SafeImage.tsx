// src/components/SafeImage.tsx
'use client';

import Image from 'next/image';
import { useState } from 'react';
import { cloudinarySrcSet, cloudinaryUrlWithWidth } from '@/lib/utils/images';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    priority?: boolean;
    unoptimized?: boolean;
    fill?: boolean;
}

export default function SafeImage({ src, alt, width, height, priority, unoptimized, fill, ...props }: SafeImageProps) {
    const [useNextImage, setUseNextImage] = useState(true);

    // Cloudinary ya optimiza en el edge: servir srcSet directo y no pasar por /_next/image.
    if (src.includes('res.cloudinary.com')) {
        const widths = [400, 800, 1200, 1600];
        return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
                src={cloudinaryUrlWithWidth(src, 800)}
                srcSet={cloudinarySrcSet(src, widths)}
                sizes={props.sizes ?? '100vw'}
                alt={alt}
                width={width}
                height={height}
                loading={priority ? 'eager' : 'lazy'}
                fetchPriority={priority ? 'high' : undefined}
                decoding="async"
                style={fill ? { position: 'absolute', inset: 0, width: '100%', height: '100%' } : undefined}
                {...props}
            />
        );
    }

    // Si hay un error al cargar con next/image, cambiamos a una etiqueta img normal
    const handleError = () => {
        console.warn(`Next/Image failed to load ${src}, falling back to <img>.`);
        setUseNextImage(false);
    };

    if (!useNextImage) {
        // Fallback a la etiqueta img estándar
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={src} alt={alt} width={width} height={height} {...props} />;
    }

    // Intento con next/image
    return (
        <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            unoptimized={unoptimized}
            fill={fill}
            onError={handleError}
            {...props}
        />
    );
}
