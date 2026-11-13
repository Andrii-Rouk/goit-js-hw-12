import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '58482734-7189c7d07ec575dfee762a78f';

export const getImagesByQuery = async (query, page = 1) => {
  const response = await axios.get(BASE_URL, {
    params: {
      key: API_KEY,
      q: query,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: true,
      page,
      per_page: 15,
    },
  });

  return response.data;
};
