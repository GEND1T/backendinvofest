export interface Peserta {
    id: number;
    name: string;
    email: string;
    phone: string;
    eventId: number; // Foreign key to Event
}