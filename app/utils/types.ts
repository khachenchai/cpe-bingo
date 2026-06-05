type UserPayload = {
    username: string;
    properties: string;
    ig: string;
    isFinished: boolean;
}

type User = {
    id: number;
    username: string;
    properties: string;
    ig: string;
    isFinished: boolean;
};

type GameUser = {
    id: number;
    username: string;
    properties: string[];
    ig: string;
    isFinished: boolean;
};

type WinType =
    | { type: "row"; index: number }
    | { type: "col"; index: number }
    | { type: "diag1" }
    | { type: "diag2" }
    | null;