import Company from "../models/company.model.js";

export const registerCompany = async (req, res) => {
  const { companyName } = req.body;
  if (!companyName) {
    return res.status(400).json({ message: "company name is required" });
  }
  let company = await Company.findOne({ name: companyName });
  if (company) {
    return res
      .status(400)
      .json({ message: "Company name already registerd on this platform" });
  }
  company = await Company.create({
    name: companyName,
    userId: req.id,
  });

  return res
    .status(201)
    .json({ message: "Company registred successfully", company });
};

export const getCompany = async (req, res) => {
  try {
    const userId = req.id; // logged in user id , usi ki comapny show hogi sabki nahi
    const companies = await Company.find({ userId });

    if (!companies) {
      return res.status(404).json({
        message: "Company Not found",
      });
    }

    return res.status(200).json({
      message: "Company found",
      companies,
    });
    
  } catch (error) {
    console.log("Error in getting the company :", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

//get company by id
export const getCompanyById = async (req, res) => {
  try {
    const comapnyId = req.params.id;
    const company = await Company.findById(comapnyId);
    if (!company) {
      return res.status(404).json({
        message: "Company not found",
      });
    }

    return res.status(200).json({
      message: "Company found",
      company,
    });
  } catch (error) {
    console.log("Error in getting the company by id :", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const updateCompany = async (req, res) => {
  try {
    const { name, description, website, location } = req.body;
    const companyId = req.params.id;
    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({
        message: "Company not found",
      });
    }
    const updateData = {
      name,
      description,
      website,
      location,
    };
    const updatedCompany = await Company.findByIdAndUpdate(
      companyId,
      updateData,
      { new: true }
    );

    if (!updatedCompany) {
      return res.status(400).json({
        message: "Failed to update the company",
      });
    }

    return res.status(200).json({
      message: "Company updated successfully",
      company: updatedCompany,
    });
  } catch (error) {
    console.log("Error in updating the company :", error);
    return res.status(500).json({
      message: "Internal server error",

    });
  }
};


