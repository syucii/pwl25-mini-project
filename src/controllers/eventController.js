import { EventModel } from "../models/eventModel.js";
import { ok, created, notFoundError } from "../utils/httpResponse.js";

export const EventController = {
  async getAll(req, res, next) {
    try {
      const data = await EventModel.findAll();
      return ok(res, data);
    } catch (e) { next(e); }
  },

  async getById(req, res, next) {
    try {
      const item = await EventModel.findById(req.params.id);
      if (!item) throw notFoundError("Event tidak ditemukan");
      return ok(res, item);
    } catch (e) { next(e); }
  },

async create (req, res, next){ 
  try{
    const item = await EventModel.create(req.body);
    return created (res, item, "Event berhasil dibuat"); 
  } catch (e) { next(e); }
},
  async update (req, res, next){
    try{
      const updated = await EventModel.update(req.params.id, req.body);
      if (!updated) throw notFoundError("Event tidak ditemukan");
      const item = await EventModel.findById(req.params.id);
      return ok (res, item, "Event diperbarui")
      } catch (e) { next(e); }
  },
  async remove (req, res, next){
    try{
      const deleted = await EventModel.remove (req.params.id);
      if (!deleted) throw notFoundError ("Event tidak ditemukan");
      return ok (res, null, "Event dihapus");
    } catch (e) { next(e); }
  },
};

