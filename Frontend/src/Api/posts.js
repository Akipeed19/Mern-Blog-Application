
export const getPosts = async (queryParams) => {
    const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/posts?` +
        new URLSearchParams(queryParams)
    );

    if (!res.ok) {
        throw new Error(`Failed to fetch posts: ${res.status}`);
    }

    return await res.json();
};
