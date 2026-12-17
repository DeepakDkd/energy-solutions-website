import express from "express";
import homeData from "../data/homeData.js";
import servicesData from "../data/servicesData.js";

const router = express.Router();

// GET /api/public/pages?page=home
// GET /api/public/pages?page=services

router.get("/pages", (req, res) => {
  try {
    const { page } = req.query;

    if (!page) {
      return res.status(400).json({
        success: false,
        message: "Page parameter is required",
      });
    }

    let data;

    if (page === "home") {
      data = homeData;
    } else if (page === "services") {
      data = servicesData;
    } else {
      return res.status(404).json({
        success: false,
        message: "Page not found",
      });
    }

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch page data",
    });
  }
});

// Temporary in-memory storage
const enquiries = [];

// POST /api/public/enquiries
router.post("/enquiries", (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    // Validate required fields
    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name, email and phone are required",
      });
    }

    const enquiry = {
      id: Date.now(),
      name,
      email,
      phone,
      message: message || "",
      createdAt: new Date(),
    };

    enquiries.push(enquiry);

    return res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to submit enquiry",
    });
  }
});

export default router;
