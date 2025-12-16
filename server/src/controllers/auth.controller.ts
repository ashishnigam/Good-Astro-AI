import { Request, Response } from 'express';

// In-memory user store for MVP
const users: any[] = [];

export const login = async (req: Request, res: Response): Promise<void> => {
    const { method, phone, email } = req.body;

    // Mock login logic
    // In a real app, verify token or OTP

    let user = users.find(u => u.email === email || u.phone === phone);

    if (!user) {
        user = {
            id: Date.now().toString(),
            name: 'New User', // Placeholder, would come from profile creation
            email,
            phone,
            hasProfile: false
        };
        users.push(user);
    }

    // Simulate token
    const token = `mock_token_${user.id}`;

    res.json({
        user,
        token
    });
};

export const updateProfile = async (req: Request, res: Response): Promise<void> => {
    const { userId, name, birthDate, birthTime, birthPlace } = req.body;

    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
        res.status(404).json({ error: 'User not found' });
        return;
    }

    users[userIndex] = {
        ...users[userIndex],
        name,
        birthDate,
        birthTime,
        birthPlace,
        hasProfile: true
    };

    res.json({ user: users[userIndex] });
};
