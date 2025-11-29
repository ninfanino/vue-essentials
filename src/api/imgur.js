import qs from 'qs';
import axios from "axios";

// const CLIENT_ID = 'c210e12941df6df';
// const ROOT_URL = 'https://api.imgur.com';
const ROOT_URL = 'https://api.giphy.com';
const UPLOAD_URL = 'https://upload.giphy.com';
const API_KEY = "IzN8J7MGVSRWn2Wsza9Sdf79xSvEbgAG";

const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30";

export default {
    login() {
        /* const queryString = {
            client_id: CLIENT_ID,
            response_type: 'token',
        };

        window.location = `${ROOT_URL}/oauth2/authorize?${qs.stringify(queryString)}`; */
        window.location = `http://localhost:8080/oauth2/callback?access_token=${mockToken}&token_type=Bearer&expires_in=3600`;
    },
    fetchImages() {
        // just to see how to comunicate modules, we dont need it
        const queryString = {
            api_key: API_KEY,
            limit: 25,
            offset: 0,
            bundle: 'messaging_non_clips'
        };
        return axios.get(`${ROOT_URL}/v1/gifs/trending?${qs.stringify(queryString)}`);
    },
    uploadImages(images) {
        const headers = {
            api_key: API_KEY,
            username: 'ninfanino'
        }

        const promises = Array.from(images).map(image => {
            const formData = new FormData();
            formData.append('file', image);
            return axios.post(`${UPLOAD_URL}/v1/gifs`, formData, {
                headers: headers,
                
            });
        });

        return Promise.all(promises);
    }
}
