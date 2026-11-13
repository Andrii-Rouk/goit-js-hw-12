import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
  showLoadMoreButton,
  hideLoadMoreButton,
} from './js/render-functions.js';

const searchForm = document.querySelector('.form');
const loadMoreBtn = document.querySelector('.btn-load-more');
const gallery = document.querySelector('.gallery');

let currentQuery = '';
let page = 1;
const perPage = 15;

const fetchAndRenderImages = async (isLoadMore = false) => {
  showLoader();
  hideLoadMoreButton();

  try {
    const data = await getImagesByQuery(currentQuery, page);

    if (data.hits.length === 0) {
      iziToast.warning({
        title: 'Caution',
        message:
          'Sorry, there are no images matching your search query. Please try again!',
        position: 'topRight',
      });
      return;
    }

    createGallery(data.hits);

    if (isLoadMore && gallery.firstElementChild) {
      const { height: cardHeight } =
        gallery.firstElementChild.getBoundingClientRect();

      window.scrollBy({
        top: cardHeight * 2,
        behavior: 'smooth',
      });
    }

    const totalLoaded = page * perPage;
    if (totalLoaded >= data.totalHits) {
      hideLoadMoreButton();
      iziToast.info({
        title: 'Info',
        message: "We're sorry, but you've reached the end of search results.",
        position: 'topRight',
      });
    } else {
      showLoadMoreButton();
    }
  } catch (error) {
    if (isLoadMore) {
      page -= 1;
      showLoadMoreButton();
    }

    iziToast.error({
      title: 'Error',
      message: 'Something went wrong while fetching images. Please try again!',
      position: 'topRight',
    });
  } finally {
    hideLoader();
  }
};

searchForm.addEventListener('submit', async event => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const searchQuery = formData.get('search-text').trim();

  if (!searchQuery) {
    iziToast.error({
      title: 'Error',
      message: 'Please fill out the search field!',
      position: 'topRight',
    });
    return;
  }

  currentQuery = searchQuery;
  page = 1;
  clearGallery();
  hideLoadMoreButton();

  await fetchAndRenderImages(false);
});

loadMoreBtn.addEventListener('click', async () => {
  page += 1;
  await fetchAndRenderImages(true);
});
