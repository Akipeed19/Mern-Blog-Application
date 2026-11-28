export const createPosts = async (post) => {
    const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/v1/posts`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(post)
        }
    );

    if (!res.ok) {
        throw new Error(`Failed to create post: ${res.status}`);
    }

    return await res.json();
};
