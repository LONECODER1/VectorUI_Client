export interface UserData {
    _id: string;
    name: string;
    email: string;
    role: "user" | "admin";
    aiCredits: number;
    createdAt?: string;
    updatedAt?: string;
}

export interface ComponentData {
    _id: string;
    name: string;
    code: string;
    props: string[];
    owner: string;
    visibility: "private" | "public";
    npmPackage?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface UserState {
    userData: UserData | null;
    allUsers: UserData[];
    allcomponents: ComponentData[];
}
