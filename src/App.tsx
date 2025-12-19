import {useEffect, useState} from '@lynx-js/react'
import ImageList from './Components/ImageList'
import ImageService from './Services/Image'
import type {Picture} from './Components/ImageCard/Picture'

export function App(props: {
  onRender?: () => void
}) {
  const [pictureData, setPictureData] = useState<Picture[]>([])

  useEffect(() => {
    ImageService.getImages().then((data) => setPictureData(data) )
  }, [])

  return (
    <view>
      <ImageList pictureData={pictureData} />
    </view>
  )
}
