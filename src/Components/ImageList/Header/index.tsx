import './index.css'
export const Header = (props: {title: string, onPress?: () => void}) => {
  const {title, onPress} = props;

  return (
    <list-item
      item-key={title}
      key={title}
      full-span={true}
      sticky-top={true}
    >
      <view className="image-list-header">
        <text className="image-list-title">{title}</text>
        <text className="image-list-menu" bindtap={onPress}>...</text>
      </view>
    </list-item>
  )
}

export default Header
