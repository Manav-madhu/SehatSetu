import { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowLeft, MapPin, Phone, CreditCard, AlertCircle, Pill, FileText } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";

// Prescription history data
interface Prescription {
  id: string;
  date: string;
  prescribedBy: string;
  medicines: string[];
  status: "Filled" | "Pending" | "Cancelled";
  pharmacy: string;
}

const prescriptionHistory: Record<string, Prescription[]> = {
  "1": [
    {
      id: "RX-2024-001",
      date: "2024-01-15",
      prescribedBy: "Dr. Anita Desai",
      medicines: ["Amlodipine 5mg - 30 tablets", "Losartan 50mg - 30 tablets"],
      status: "Filled",
      pharmacy: "Apollo Pharmacy, MG Road"
    },
    {
      id: "RX-2023-089",
      date: "2023-12-10",
      prescribedBy: "Dr. Anita Desai",
      medicines: ["Amlodipine 5mg - 30 tablets", "Hydrochlorothiazide 25mg - 30 tablets"],
      status: "Filled",
      pharmacy: "Medplus Pharmacy, Bangalore"
    },
    {
      id: "RX-2023-067",
      date: "2023-11-05",
      prescribedBy: "Dr. Anita Desai",
      medicines: ["Metoprolol 25mg - 30 tablets"],
      status: "Filled",
      pharmacy: "Apollo Pharmacy, MG Road"
    }
  ],
  "2": [
    {
      id: "RX-2024-045",
      date: "2024-02-02",
      prescribedBy: "Dr. Ramesh Gupta",
      medicines: ["Azithromycin 500mg - 5 tablets", "Salbutamol Inhaler - 1 unit", "Prednisolone 10mg - 10 tablets"],
      status: "Filled",
      pharmacy: "Max Healthcare Pharmacy"
    },
    {
      id: "RX-2024-023",
      date: "2024-01-20",
      prescribedBy: "Dr. Ramesh Gupta",
      medicines: ["Amoxicillin 500mg - 15 tablets", "Cetirizine 10mg - 10 tablets"],
      status: "Filled",
      pharmacy: "AIIMS Pharmacy"
    }
  ],
  "3": [
    {
      id: "RX-2024-034",
      date: "2024-01-28",
      prescribedBy: "Dr. Priya Mehta",
      medicines: ["Metformin 500mg - 60 tablets", "Glimepiride 2mg - 30 tablets"],
      status: "Filled",
      pharmacy: "Sterling Pharmacy, Ahmedabad"
    },
    {
      id: "RX-2024-012",
      date: "2024-01-10",
      prescribedBy: "Dr. Priya Mehta",
      medicines: ["Insulin Glargine - 2 vials", "Sitagliptin 100mg - 30 tablets"],
      status: "Pending",
      pharmacy: "Civil Hospital Pharmacy"
    },
    {
      id: "RX-2023-098",
      date: "2023-12-28",
      prescribedBy: "Dr. Priya Mehta",
      medicines: ["Metformin 500mg - 60 tablets"],
      status: "Filled",
      pharmacy: "Sterling Pharmacy, Ahmedabad"
    }
  ],
  "4": [
    {
      id: "RX-2024-018",
      date: "2024-01-22",
      prescribedBy: "Dr. Sanjay Roy",
      medicines: ["Ibuprofen 400mg - 20 tablets", "Diclofenac 50mg - 15 tablets"],
      status: "Filled",
      pharmacy: "Fortis Pharmacy, Kolkata"
    },
    {
      id: "RX-2023-102",
      date: "2023-12-15",
      prescribedBy: "Dr. Sanjay Roy",
      medicines: ["Paracetamol 500mg - 30 tablets", "Glucosamine Sulfate - 60 capsules"],
      status: "Filled",
      pharmacy: "Apollo Pharmacy, Park Street"
    }
  ],
  "5": [
    {
      id: "RX-2024-005",
      date: "2024-01-08",
      prescribedBy: "Dr. Kavita Iyer",
      medicines: ["Multivitamin Tablets - 30 tablets", "Vitamin D3 1000IU - 30 tablets"],
      status: "Filled",
      pharmacy: "Government Hospital Pharmacy"
    }
  ],
  "6": [
    {
      id: "RX-2024-056",
      date: "2024-02-03",
      prescribedBy: "Dr. Arun Reddy",
      medicines: ["Aspirin 75mg - 30 tablets", "Clopidogrel 75mg - 30 tablets", "Atorvastatin 40mg - 30 tablets"],
      status: "Filled",
      pharmacy: "Care Hospital Pharmacy"
    },
    {
      id: "RX-2024-044",
      date: "2024-01-30",
      prescribedBy: "Dr. Arun Reddy",
      medicines: ["Nitroglycerin Spray - 1 unit", "Bisoprolol 5mg - 30 tablets", "Ramipril 5mg - 30 tablets"],
      status: "Pending",
      pharmacy: "Care Hospital Pharmacy"
    },
    {
      id: "RX-2024-021",
      date: "2024-01-15",
      prescribedBy: "Dr. Arun Reddy",
      medicines: ["Aspirin 75mg - 30 tablets", "Atorvastatin 40mg - 30 tablets"],
      status: "Filled",
      pharmacy: "Apollo Pharmacy, Banjara Hills"
    }
  ]
};

// Medicine availability data based on medical conditions
const medicinesByCondition: Record<string, Array<{ name: string; availability: "In Stock" | "Low Stock" | "Out of Stock" }>> = {
  "Hypertension": [
    { name: "Amlodipine 5mg", availability: "In Stock" },
    { name: "Losartan 50mg", availability: "In Stock" },
    { name: "Metoprolol 25mg", availability: "Low Stock" },
    { name: "Hydrochlorothiazide 25mg", availability: "In Stock" },
  ],
  "Acute Respiratory Infection": [
    { name: "Azithromycin 500mg", availability: "In Stock" },
    { name: "Amoxicillin 500mg", availability: "In Stock" },
    { name: "Salbutamol Inhaler", availability: "Low Stock" },
    { name: "Prednisolone 10mg", availability: "In Stock" },
    { name: "Cetirizine 10mg", availability: "In Stock" },
  ],
  "Diabetes Type 2": [
    { name: "Metformin 500mg", availability: "In Stock" },
    { name: "Glimepiride 2mg", availability: "In Stock" },
    { name: "Insulin Glargine", availability: "Low Stock" },
    { name: "Sitagliptin 100mg", availability: "In Stock" },
  ],
  "Arthritis": [
    { name: "Ibuprofen 400mg", availability: "In Stock" },
    { name: "Diclofenac 50mg", availability: "In Stock" },
    { name: "Paracetamol 500mg", availability: "In Stock" },
    { name: "Glucosamine Sulfate", availability: "Low Stock" },
    { name: "Methylprednisolone 4mg", availability: "Out of Stock" },
  ],
  "Routine Health Checkup": [
    { name: "Multivitamin Tablets", availability: "In Stock" },
    { name: "Vitamin D3 1000IU", availability: "In Stock" },
    { name: "Calcium Carbonate 500mg", availability: "In Stock" },
  ],
  "Cardiac Arrest": [
    { name: "Aspirin 75mg", availability: "In Stock" },
    { name: "Clopidogrel 75mg", availability: "In Stock" },
    { name: "Atorvastatin 40mg", availability: "In Stock" },
    { name: "Nitroglycerin Spray", availability: "Low Stock" },
    { name: "Bisoprolol 5mg", availability: "In Stock" },
    { name: "Ramipril 5mg", availability: "In Stock" },
  ],
};

// Mock patient profiles
const mockPatientProfiles: Record<string, any> = {
  "1": {
    id: "1",
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    aadhar: "1234 5678 9012",
    photo: "https://images.unsplash.com/photo-1659353887804-fc7f9313021a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBpbmRpYW4lMjBkb2N0b3IlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzAxOTQ5Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    address: "123, MG Road, Bangalore, Karnataka - 560001",
    medicalCondition: "Hypertension",
    severity: "Moderate",
    distanceFromCenter: "2.5 km"
  },
  "2": {
    id: "2",
    name: "Priya Sharma",
    phone: "+91 87654 32109",
    aadhar: "2345 6789 0123",
    photo: "https://images.unsplash.com/photo-1704927768421-bc9549b5097d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHByb2Zlc3Npb25hbCUyMGhlYWRzaG90fGVufDF8fHx8MTc3MDE5MTM0Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    address: "456, Nehru Place, New Delhi - 110019",
    medicalCondition: "Acute Respiratory Infection",
    severity: "Critical",
    distanceFromCenter: "5.8 km"
  },
  "3": {
    id: "3",
    name: "Amit Patel",
    phone: "+91 76543 21098",
    aadhar: "3456 7890 1234",
    photo: "https://images.unsplash.com/photo-1656221007870-dbb3900d6d99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBidXNpbmVzc21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MDE5NDkyOHww&ixlib=rb-4.1.0&q=80&w=1080",
    address: "789, CG Road, Ahmedabad, Gujarat - 380009",
    medicalCondition: "Diabetes Type 2",
    severity: "Mild",
    distanceFromCenter: "1.2 km"
  },
  "4": {
    id: "4",
    name: "Sunita Verma",
    phone: "+91 65432 10987",
    aadhar: "4567 8901 2345",
    photo: "https://images.unsplash.com/photo-1583590019912-19cdc55ec80e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MDE5NDkyOHww&ixlib=rb-4.1.0&q=80&w=1080",
    address: "321, Park Street, Kolkata, West Bengal - 700016",
    medicalCondition: "Arthritis",
    severity: "Moderate",
    distanceFromCenter: "3.7 km"
  },
  "5": {
    id: "5",
    name: "Vikram Singh",
    phone: "+91 54321 09876",
    aadhar: "5678 9012 3456",
    photo: "https://images.unsplash.com/photo-1649433658557-54cf58577c68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwxfHx8fDE3NzAxOTQ5Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    address: "654, Brigade Road, Chennai, Tamil Nadu - 600001",
    medicalCondition: "Routine Health Checkup",
    severity: "None",
    distanceFromCenter: "4.3 km"
  },
  "6": {
    id: "6",
    name: "Meera Reddy",
    phone: "+91 43210 98765",
    aadhar: "6789 0123 4567",
    photo: "https://images.unsplash.com/photo-1704927768421-bc9549b5097d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMGhlYWRzaG90JTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MDEwMDMyNnww&ixlib=rb-4.1.0&q=80&w=1080",
    address: "987, Banjara Hills, Hyderabad, Telangana - 500034",
    medicalCondition: "Cardiac Arrest",
    severity: "Critical",
    distanceFromCenter: "8.9 km"
  }
};

export function PatientProfile() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("operatorLoggedIn");
    if (!isLoggedIn) {
      navigate("/");
    }
  }, [navigate]);

  const patient = id ? mockPatientProfiles[id] : null;

  if (!patient) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <p className="text-center">Patient not found</p>
            <Button onClick={() => navigate("/dashboard")} className="w-full mt-4">
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "bg-red-100 text-red-800 hover:bg-red-100";
      case "Moderate":
        return "bg-orange-100 text-orange-800 hover:bg-orange-100";
      case "Mild":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100";
      case "None":
        return "bg-green-100 text-green-800 hover:bg-green-100";
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <Button 
            onClick={() => navigate("/dashboard")} 
            variant="ghost"
            className="mb-2"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <h1 className="text-2xl text-slate-900">Patient Profile</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Profile Picture and Basic Info */}
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0">
                <img
                  src={patient.photo}
                  alt={patient.name}
                  className="w-40 h-40 rounded-lg object-cover border-2 border-slate-200"
                />
              </div>
              
              <div className="flex-1 space-y-4 w-full">
                <div>
                  <h2 className="text-2xl mb-1">{patient.name}</h2>
                  <div className="flex flex-wrap gap-2 text-sm text-slate-600">
                    <div className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      {patient.phone}
                    </div>
                    <div className="flex items-center gap-1">
                      <CreditCard className="w-4 h-4" />
                      Aadhar: {patient.aadhar}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-1 text-slate-500 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-slate-700">Address</p>
                      <p className="text-sm text-slate-600">{patient.address}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <h3 className="text-lg mb-4">Medical Information</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-slate-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="w-4 h-4 text-slate-500" />
                    <p className="text-sm font-medium text-slate-700">Medical Condition</p>
                  </div>
                  <p className="text-slate-900">{patient.medicalCondition}</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-slate-700 mb-2">Severity</p>
                  <Badge className={getSeverityColor(patient.severity)}>
                    {patient.severity}
                  </Badge>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-slate-700 mb-2">
                    Distance from Nearest Center
                  </p>
                  <p className="text-slate-900">{patient.distanceFromCenter}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <h3 className="text-lg mb-4">Medicine Availability</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {medicinesByCondition[patient.medicalCondition]?.map((medicine) => (
                  <div key={medicine.name} className="bg-slate-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Pill className="w-4 h-4 text-slate-500" />
                      <p className="text-sm font-medium text-slate-700">Medicine</p>
                    </div>
                    <p className="text-slate-900">{medicine.name}</p>
                    <Badge
                      className={
                        medicine.availability === "In Stock"
                          ? "bg-green-100 text-green-800 hover:bg-green-100"
                          : medicine.availability === "Low Stock"
                          ? "bg-orange-100 text-orange-800 hover:bg-orange-100"
                          : "bg-red-100 text-red-800 hover:bg-red-100"
                      }
                    >
                      {medicine.availability}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <h3 className="text-lg mb-4">Prescription History</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Prescription ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Prescribed By</TableHead>
                    <TableHead>Medicines</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Pharmacy</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {prescriptionHistory[id]?.map((prescription) => (
                    <TableRow key={prescription.id}>
                      <TableCell className="font-medium">{prescription.id}</TableCell>
                      <TableCell>{prescription.date}</TableCell>
                      <TableCell>{prescription.prescribedBy}</TableCell>
                      <TableCell>
                        <ul className="list-disc list-inside">
                          {prescription.medicines.map((medicine) => (
                            <li key={medicine}>{medicine}</li>
                          ))}
                        </ul>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            prescription.status === "Filled"
                              ? "bg-green-100 text-green-800 hover:bg-green-100"
                              : prescription.status === "Pending"
                              ? "bg-orange-100 text-orange-800 hover:bg-orange-100"
                              : "bg-red-100 text-red-800 hover:bg-red-100"
                          }
                        >
                          {prescription.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{prescription.pharmacy}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}