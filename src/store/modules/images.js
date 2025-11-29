import api from '../../api/imgur';
import { router } from '@/main';

const state = {
    images: [],
}

const getters = {
    allImages: state => state.images,
}

const actions = {
    async fetchImages({ rootState, commit }) {
        const { token } = rootState.auth;
        const response = await api.fetchImages(token);

        commit('setImages', response.data.data);
    },
    // eslint-disable-next-line 
    async uploadImages({  }, images) {
        // call api
        await api.uploadImages(images);

        // redirect user to imagelist component
        router.push('/');
    }
}

const mutations = {
    setImages: (state, images) => {
        state.images = images;
    }
}

export default {
    state,
    getters,
    actions,
    mutations
}