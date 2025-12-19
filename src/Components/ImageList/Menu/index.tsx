import './index.css'
import {columnsMap, type layoutOption} from "./utils"

const Menu = (props: {
  isVisible: boolean
  onMenuTap: (option: layoutOption) => void
  onMenuClose: () => void
}) => {
  const {isVisible, onMenuClose, onMenuTap} = props
    const baseStyle = {
    opacity: isVisible ? "1" : "0.1" as const,
    visibility: (isVisible ? "visible" : "hidden") as "visible" | "hidden",
    top: isVisible ? "10px" : "0px",
    transform: isVisible ? "scale(1) translate(0px,0px)" : "scale(0) translate(150px,-30px)"
  };
  return (
    <view
      className="menu"
      style={{visibility: baseStyle.visibility, opacity: baseStyle.opacity, top: baseStyle.top, transform: baseStyle.transform}}
      bindtap={onMenuClose}
    >
      {
        Object.keys(columnsMap).map((option) => {
          return (
            <view>
              <text
                className="text"
                bindtap={() => {onMenuTap(option as layoutOption)}}
              >{option}</text>
            </view>
          )
        })
      }
    </view>
  )
}

export default Menu
