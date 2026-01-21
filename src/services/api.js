import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
});

export const generateResumeData = async (linkedinUrl) => {
  try {
    // O seu cURL usa query params, então passamos via 'params' no axios
    const response = await api.post('/generate-json', null, {
      params: {
        linkedin_url: linkedinUrl
      },
      headers: {
        'User-Agent': 'ResumeAI-Frontend/1.0'
      }
    });
    return response.data;
  } catch (error) {
    console.error("Erro na chamada da API:", error);
    throw error;
  }
};