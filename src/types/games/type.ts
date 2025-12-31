
export interface Prize {
    id?: number;
    name: string;
    type: "money" | "bonus" | "physical" | string;
    quantity: number;
    ordering?: number;
    image?: string | null;
}

export interface StoreInfo {
    id: number;
    name: string;
    address?: string;
}

export type GameStatus = "draft" | "locked" | "active" | "finished";

export interface Game {
    id: number;
    store: StoreInfo;
    name: string;
    description?: string | null;
    status: GameStatus;
    all_clients: boolean;
    from_bonus?: number | null;
    to_bonus?: number | null;
    eligible_clients_count?: number;
    prizes: Prize[];
    created_at?: string;
    created_by?: number;
    finished_at?: string | null;
}

export interface Participant {
    length: number;
    id: number;
    full_name?: string | null;
    phone_number: string;
}

export interface ParticipantsResponse {
    game_status: string;
    participants_count: number;
    next: string | null;
    previous: string | null;
    participants: Participant[];
}

export interface Winner {
    length: number;
    id: number;
    participant: Participant;
    prize: Prize;
    created_at: string;
}

export interface WinnersResponse {
    game: string;
    total_winners: number;
    next: string | null;
    previous: string | null;
    winners: Winner[];
}