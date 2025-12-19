import type {Picture} from "../../Components/ImageCard/Picture"

const getImages = async (page?: number): Promise<Picture[]> => {
  const imageList = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=100`)
  return imageList.json()
}

const ImageService = {
  getImages
}

export default ImageService
