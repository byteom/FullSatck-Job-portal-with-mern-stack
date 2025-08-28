import Job from "../models/job.model.js";

export const postJob = async (req, res) => {
  try {
    const {
      title,
      description,
      requirements,
      salary,
      location,
      jobType,
      experienceLevel,
      position,
      companyId,
    } = req.body;
    const userId = req.id;
    if (
      !title ||
      !description ||
      !requirements ||
      !salary ||
      !location ||
      !jobType ||
      !experienceLevel ||
      !position ||
      !companyId
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const job = await Job.create({
      title,
      description,
      requirements: requirements.split(","),
      salary: Number(salary),
      location,
      jobType,
      experienceLevel: Number(experienceLevel),
      position,
      company: companyId,
      createdBy: userId,
    });
    return res.status(201).json({
      message: "Job posted successfully",
      job,
    });
  } catch (error) {
    console.log("Error in posting the job :", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const getAllJobs = async (req, res) => {
  try {
    const keyword = req.query.keyword || "";

    const query = {
      $or: [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
        { requirements: { $regex: keyword, $options: "i" } },
        { location: { $regex: keyword, $options: "i" } },
        { jobType: { $regex: keyword, $options: "i" } },
        { experienceLevel: { $regex: keyword, $options: "i" } },
        { position: { $regex: keyword, $options: "i" } },
        { company: { $regex: keyword, $options: "i" } },
      ],
    };
    const jobs = await Job.find(query)
      .populate("company", "name")
      .populate("createdBy", "name")
      .sort({ createdAt: -1 })
      .limit(10);

    if (!jobs.length) {
      return res.status(404).json({
        message: "No jobs found",
      });
    }

    return res.status(200).json({
      message: "Jobs fetched successfully",
      jobs,
    });
  } catch (error) {
    console.log("Error in fetching the jobs :", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};


//this is for getting the job by id for student
export const getJobById = async (req, res) => {
  try {
    const jobId = req.params.id;
    if (!jobId) {
      return res.status(400).json({
        message: "Job ID is required",
      });
    }
    const job = await Job.findById(jobId)
      .populate("company", "name")
      .populate("createdBy", "name");

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }
    return res.status(200).json({
      message: "Job fetched successfully",
      job,
    });
  } catch (error) {
    console.log("Error in fetching the job :", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

//this is for getting the job by id for company
export const getAdminJobs = async (req, res) => {
  try {
   const adminId = req.id
   const jobs = await.find({createdBy:adminId})

   if(!jobs){
    return res.status(400).json({
        message: "Jobs Not found",
      });
   }

   return res.status(200).json({
    jobs,
    success:true
   })
  } catch (error) {
    console.log("Error in fetching the job :", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};