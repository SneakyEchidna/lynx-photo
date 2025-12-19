import {useState} from "@lynx-js/react";
import "./index.css";
import type {Picture} from "./Picture";

export default function ImageCard(props: {picture: Picture}) {
  const {picture} = props;

  const [isSelected, setIsSelected] = useState(false)

  const imageStyle = {
    width: "100%", aspectRatio: picture.width / picture.height
  }

  const baseStyle = {
    borderRadius: isSelected ? "20px" : "0",
  };

  return (
    <view
      className={`picture-wrapper`}
      bindtap={() => setIsSelected(!isSelected)}
    >
      <view
        className={`background${isSelected ? ' selected' : ''}`}
        style={{borderRadius: baseStyle.borderRadius}}
      >
        <image
          className="image"
          style={imageStyle}
          src={picture.download_url}
        />
      </view>
    </view>
  );
}
