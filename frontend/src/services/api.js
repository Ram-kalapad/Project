const BASE_URL = 'http://localhost:5000/api';

const handleResponse = async (res) => {
    if (!res.ok) {
        let errMsg = 'API Request Failed';
        try {
            const errData = await res.json();
            errMsg = errData.error || errData.message || errMsg;
        } catch (e) {
            errMsg = res.statusText || errMsg;
        }
        throw new Error(errMsg);
    }
    // Return true for 204 No Content or empty responses, otherwise parse JSON
    if (res.status === 204) return true;
    try {
        return await res.json();
    } catch {
        return true;
    }
};

export const api = {
    // USERS (Auth)
    login: async (credentials) => {
        const res = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
        });
        return await handleResponse(res);
    },
    
    signup: async (userData) => {
        const res = await fetch(`${BASE_URL}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        return await handleResponse(res);
    },

    getPendingUsers: async () => {
        const res = await fetch(`${BASE_URL}/auth/pending`);
        return await handleResponse(res);
    },

    updateUserStatus: async (id, status) => {
        const res = await fetch(`${BASE_URL}/auth/${id}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
        });
        return await handleResponse(res);
    },
    
    // BOOKS
    getBooks: async () => {
        const res = await fetch(`${BASE_URL}/books`);
        return await handleResponse(res);
    },
    addBook: async (bookData) => {
        const res = await fetch(`${BASE_URL}/books`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookData)
        });
        return await handleResponse(res);
    },
    updateBook: async (id, updatedData) => {
        const res = await fetch(`${BASE_URL}/books/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        });
        return await handleResponse(res);
    },
    deleteBook: async (id) => {
        const res = await fetch(`${BASE_URL}/books/${id}`, { method: 'DELETE' });
        return await handleResponse(res);
    },

    // MEMBERS
    getMembers: async () => {
        const res = await fetch(`${BASE_URL}/members`);
        return await handleResponse(res);
    },
    addMember: async (memberData) => {
        const res = await fetch(`${BASE_URL}/members`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(memberData)
        });
        return await handleResponse(res);
    },
    updateMember: async (id, updatedData) => {
        const res = await fetch(`${BASE_URL}/members/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        });
        return await handleResponse(res);
    },
    deleteMember: async (id) => {
        const res = await fetch(`${BASE_URL}/members/${id}`, { method: 'DELETE' });
        return await handleResponse(res);
    },
    toggleMemberStatus: async (id) => {
        const res = await fetch(`${BASE_URL}/members/${id}/status`, { method: 'PUT' });
        return await handleResponse(res);
    },

    // ISSUES
    getIssues: async () => {
        const res = await fetch(`${BASE_URL}/issue`);
        return await handleResponse(res);
    },
    requestIssue: async (memberId, bookId) => {
        const res = await fetch(`${BASE_URL}/issue`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ memberId, bookId })
        });
        return await handleResponse(res);
    },
    approveIssue: async (issueId) => {
        const res = await fetch(`${BASE_URL}/issue/${issueId}/approve`, { method: 'PUT' });
        return await handleResponse(res);
    },
    rejectIssue: async (issueId) => {
        const res = await fetch(`${BASE_URL}/issue/${issueId}/reject`, { method: 'PUT' });
        return await handleResponse(res);
    },
    returnBook: async (issueId, fineAmount) => {
        const res = await fetch(`${BASE_URL}/issue/${issueId}/return`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fineAmount })
        });
        return await handleResponse(res);
    },

    // LOGS
    getLogs: async () => {
        const res = await fetch(`${BASE_URL}/logs`);
        return await handleResponse(res);
    },

    // SMART RECOMMENDATION LOGIC
    getRecommendationsForMember: async (memberId) => {
        const res = await fetch(`${BASE_URL}/recommendations/${memberId}`);
        return await handleResponse(res);
    }
};
