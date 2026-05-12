import { Request, Response } from "express";
import { Peserta } from "../types/peserta";

let peserta: Peserta[] = [];

//1 menampilkan data peserta
export const getPeserta = (req: Request, res: Response) => {
    res.status(200).json({ message: "data peserta berhasil ditampilkan", data: peserta });
    };

//2 menyimpan data peserta
export const createPeserta = (req: Request, res: Response) => {
    const { name, email, phone, eventId } = req.body;
    let newPeserta: Peserta;
    if (!name || !email) {
        res.status(500).json({ message: "Nama dan email harus diisi" });
        return;
    }
    newPeserta = {
        id: Date.now(),
        name: name,
        email: email,
        phone: phone,
        eventId: eventId,
    };
    peserta.push(newPeserta);
    res.status(201).json({ message: "peserta berhasil disimpan", data: newPeserta });
    };

//3 menampilkan data peserta berdasarkan id
export const getPesertaById = (req: Request<{ id: string }>, res: Response): void => {
    const pesertaId = parseInt(req.params.id, 10);
    const pesertaData = peserta.find((p) => p.id === pesertaId);

    if (!pesertaData) {
        res.status(404).json({ success: false, message: 'Peserta tidak ditemukan' });
        return;
    }

    res.status(200).json({ success: true, data: pesertaData });
};

//4 mengupdate peserta berdasarkan id
export const updatePesertaById = (req: Request<{ id: string }>, res: Response) => {
    const pesertaId = parseInt(req.params.id, 10);
    const pesertaIndex = peserta.findIndex((p) => p.id === pesertaId);

    if (pesertaIndex === -1) {
        res.status(404).json({ success: false, message: 'Peserta tidak ditemukan' });
        return;
    }

    const existingPeserta = peserta[pesertaIndex];

    if (!existingPeserta) {
        res.status(404).json({ success: false, message: 'Event tidak valid' });
        return;
    }

    const { name, email, phone, eventId } = req.body;
    
    const updatedPeserta : Peserta  = {
        id: pesertaId,
        name: name || existingPeserta.name,
        email: email || existingPeserta.email,
        phone: phone || existingPeserta.phone,
        eventId: eventId || existingPeserta.eventId,
    };

    peserta[pesertaIndex] = updatedPeserta;

    res.status(200).json({ success: true, message: 'Peserta berhasil diperbarui', data: peserta[pesertaIndex] });
};  

//5 menghapus peserta berdasarkan id
export const deletePesertaById = (req: Request<{ id: string }>, res: Response) => {
    const pesertaId = parseInt(req.params.id, 10);
    const pesertaIndex = peserta.findIndex((p) => p.id === pesertaId);

    if (pesertaIndex === -1) {
        res.status(404).json({ success: false, message: 'Peserta tidak ditemukan' });
        return;
    }

    peserta.splice(pesertaIndex, 1);

    res.status(200).json({ success: true, message: 'Peserta berhasil dihapus' });
};