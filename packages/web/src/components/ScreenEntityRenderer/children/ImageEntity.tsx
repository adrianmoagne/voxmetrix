import { useState } from "react";

interface ImageEntityProps {
	uid: string;
	imageSrc: string;
	alt?: string;
	trackingTargetId?: string;
	/** Share of its grid cell (1-100); the cell is a size container. */
	size: number;
}

const ImageEntity: React.FC<ImageEntityProps> = ({
	uid,
	imageSrc,
	alt = "",
	trackingTargetId,
	size,
}) => {
	const [loaded, setLoaded] = useState<{ src: string; aspect: number } | null>(null);
	const aspect = loaded?.src === imageSrc ? loaded.aspect : null;

	// Width fits the image's own aspect ratio inside size% of the cell, so the element's box
	// (which eye tracking records) has no empty margins around the picture.
	const sizedStyle: React.CSSProperties = {
		width: aspect ? `min(${size}cqw, ${size * aspect}cqh)` : `${size}cqw`,
		height: "auto",
		maxWidth: "none",
		maxHeight: `${size}cqh`,
	};

	return (
		<img
			id={trackingTargetId ? `target-${trackingTargetId}` : undefined}
			data-entity-uid={uid}
			src={imageSrc}
			alt={alt}
			onLoad={(event) => {
				const { naturalWidth, naturalHeight } = event.currentTarget;
				if (naturalWidth && naturalHeight) {
					setLoaded({ src: imageSrc, aspect: naturalWidth / naturalHeight });
				}
			}}
			style={{
				objectFit: "contain",
				borderRadius: "4px",
				...sizedStyle,
			}}
		/>
	);
};

export default ImageEntity;
