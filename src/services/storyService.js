import axios from "axios";
import { API_URL } from "../config/api";
import { mockStories, delay } from "./mockData";

// Set this to true to use mock data instead of the API
const USE_MOCK_DATA = true;

export const getAllStories = async () => {
  if (USE_MOCK_DATA) {
    console.log("📚 Using mock data for stories");
    await delay(500);
    return mockStories;
  }

  try {
    console.log(`📡 Fetching stories from ${API_URL}/stories`);
    const response = await axios.get(`${API_URL}/stories`);
    return response.data;
  } catch (error) {
    console.error("Error fetching stories:", error.response?.status, error.message);
    console.log("⚠️ Falling back to mock data");
    await delay(500);
    return mockStories;
  }
};

export const getStoryById = async (id) => {
  if (USE_MOCK_DATA) {
    await delay(300);
    const story = mockStories.find((s) => s.id === parseInt(id));
    if (!story) {
      throw new Error(`Story with id ${id} not found`);
    }
    return story;
  }

  try {
    const response = await axios.get(`${API_URL}/stories/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching story:", error.response?.status, error.message);
    // Fallback to mock data
    const story = mockStories.find((s) => s.id === parseInt(id));
    if (!story) {
      throw new Error(`Story with id ${id} not found`);
    }
    return story;
  }
};

export const createStory = async (storyData) => {
  if (USE_MOCK_DATA) {
    await delay(500);
    const newStory = {
      id: Math.max(...mockStories.map((s) => s.id), 0) + 1,
      ...storyData,
    };
    mockStories.push(newStory);
    console.log("✅ Story created (mock):", newStory);
    return newStory;
  }

  try {
    const response = await axios.post(`${API_URL}/stories`, storyData);
    return response.data;
  } catch (error) {
    console.error("Error creating story:", error.response?.status, error.message);
    // Fallback to mock data
    const newStory = {
      id: Math.max(...mockStories.map((s) => s.id), 0) + 1,
      ...storyData,
    };
    mockStories.push(newStory);
    return newStory;
  }
};

export const updateStory = async ({ id, storyData }) => {
  if (USE_MOCK_DATA) {
    await delay(500);
    const index = mockStories.findIndex((s) => s.id === parseInt(id));
    if (index === -1) {
      throw new Error(`Story with id ${id} not found`);
    }
    const updatedStory = { ...mockStories[index], ...storyData, id: parseInt(id) };
    mockStories[index] = updatedStory;
    console.log("✅ Story updated (mock):", updatedStory);
    return updatedStory;
  }

  try {
    const response = await axios.put(
      `${API_URL}/stories/${id}`,
      storyData
    );
    return response.data;
  } catch (error) {
    console.error("Error updating story:", error.response?.status, error.message);
    // Fallback to mock data
    const index = mockStories.findIndex((s) => s.id === parseInt(id));
    if (index === -1) {
      throw new Error(`Story with id ${id} not found`);
    }
    const updatedStory = { ...mockStories[index], ...storyData, id: parseInt(id) };
    mockStories[index] = updatedStory;
    return updatedStory;
  }
};

export const deleteStory = async (id) => {
  if (USE_MOCK_DATA) {
    await delay(500);
    const index = mockStories.findIndex((s) => s.id === parseInt(id));
    if (index === -1) {
      throw new Error(`Story with id ${id} not found`);
    }
    const deletedStory = mockStories.splice(index, 1)[0];
    console.log("✅ Story deleted (mock):", deletedStory);
    return deletedStory;
  }

  try {
    const response = await axios.delete(`${API_URL}/stories/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting story:", error.response?.status, error.message);
    // Fallback to mock data
    const index = mockStories.findIndex((s) => s.id === parseInt(id));
    if (index === -1) {
      throw new Error(`Story with id ${id} not found`);
    }
    const deletedStory = mockStories.splice(index, 1)[0];
    return deletedStory;
  }
};
