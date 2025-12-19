import "./index.css";
import {calculateEstimatedSize} from "./utils";
import type {Picture} from "../ImageCard/Picture";
import ImageCard from "../ImageCard";
import Header from "./Header";
import {useState} from "@lynx-js/react";
import {columnsMap, type layoutOption} from "./Menu/utils";
import Menu from "./Menu";

export const ImageList = (props: {pictureData: Picture[]}) => {
  const {pictureData} = props;

  const [columns, setColumns] = useState(4);
  const [isMenuOpened, setIsMenuOpened] = useState(false);

  const handleMenuTap = (option: layoutOption) => {
    setColumns(columnsMap[option]);
    setIsMenuOpened(false)
  }

  return (
    <view className="gallery-wrapper">
      <Menu
        isVisible={isMenuOpened}
        onMenuClose={() => setIsMenuOpened(false)}
        onMenuTap={handleMenuTap}
      />
      <list
        className="list"
        list-type="waterfall"
        column-count={columns}
        scroll-orientation="vertical"
        custom-list-name="list-container"
        sticky={true}
      >
        <Header title="Today" onPress={() => {
          setIsMenuOpened(true)
        }} />
        {pictureData.map((picture: Picture, index: number) => (
          <list-item
            estimated-main-axis-size-px={calculateEstimatedSize(picture.width, picture.height)}
            item-key={"" + index}
            key={"" + index}
          >
            <ImageCard picture={picture} />
          </list-item>
        ))}
      </list>
    </view>
  );
};

export default ImageList;
