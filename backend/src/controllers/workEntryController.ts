import type { Request, Response } from "express";
import WorkEntry from "../models/WorkEntry"; 

export const getEntries = async (
  req: Request,
  res: Response
) => {
  try {
    const entries = await WorkEntry.find().sort({
      date: -1,
    });

    res.json(entries);
  } catch {
    res.status(500).json({
      message: "Error fetching",
    });
  }
};

export const createEntry = async (
  req: Request,
  res: Response
) => {
  try {
    const entry = await WorkEntry.create(req.body);

    res.status(201).json(entry);
  } catch {
    res.status(400).json({
      message: "Create failed",
    });
  }
};

export const deleteEntry = async (
  req: Request,
  res: Response
) => {
  try {
    await WorkEntry.findByIdAndDelete(req.params.id);

    res.json({
      message: "Deleted",
    });
  } catch {
    res.status(400).json({
      message: "Delete failed",
    });
  }
};