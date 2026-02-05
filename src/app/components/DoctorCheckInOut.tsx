import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { CreditCard, QrCode, Fingerprint, Clock } from "lucide-react";

interface DoctorCheckInRecord {
  id: string;
  name: string;
  specialty: string;
  currentStatus: "Checked In" | "Checked Out";
  lastAction: string;
  checkInTime?: string;
  checkOutTime?: string;
  checkInMethod?: "NFC" | "QR" | "Biometric";
  checkOutMethod?: "NFC" | "QR" | "Biometric";
  location: string;
}

// Mock doctor check-in/out data
const doctorCheckInData: DoctorCheckInRecord[] = [
  {
    id: "DOC001",
    name: "Dr. Anita Desai",
    specialty: "Cardiology",
    currentStatus: "Checked In",
    lastAction: "2024-02-05 08:30 AM",
    checkInTime: "2024-02-05 08:30 AM",
    checkInMethod: "NFC",
    location: "Cardiology Department - Floor 3"
  },
  {
    id: "DOC002",
    name: "Dr. Ramesh Gupta",
    specialty: "Pulmonology",
    currentStatus: "Checked In",
    lastAction: "2024-02-05 07:45 AM",
    checkInTime: "2024-02-05 07:45 AM",
    checkInMethod: "Biometric",
    location: "Respiratory Care Unit - Floor 2"
  },
  {
    id: "DOC003",
    name: "Dr. Priya Mehta",
    specialty: "Endocrinology",
    currentStatus: "Checked Out",
    lastAction: "2024-02-04 06:15 PM",
    checkInTime: "2024-02-04 08:00 AM",
    checkOutTime: "2024-02-04 06:15 PM",
    checkInMethod: "QR",
    checkOutMethod: "QR",
    location: "Diabetes Clinic - Floor 1"
  },
  {
    id: "DOC004",
    name: "Dr. Sanjay Roy",
    specialty: "Orthopedics",
    currentStatus: "Checked In",
    lastAction: "2024-02-05 09:00 AM",
    checkInTime: "2024-02-05 09:00 AM",
    checkInMethod: "Biometric",
    location: "Orthopedic Ward - Floor 4"
  },
  {
    id: "DOC005",
    name: "Dr. Kavita Iyer",
    specialty: "General Medicine",
    currentStatus: "Checked In",
    lastAction: "2024-02-05 08:15 AM",
    checkInTime: "2024-02-05 08:15 AM",
    checkInMethod: "NFC",
    location: "OPD - Ground Floor"
  },
  {
    id: "DOC006",
    name: "Dr. Arun Reddy",
    specialty: "Cardiology",
    currentStatus: "Checked In",
    lastAction: "2024-02-05 07:30 AM",
    checkInTime: "2024-02-05 07:30 AM",
    checkInMethod: "QR",
    location: "Emergency Department"
  },
  {
    id: "DOC007",
    name: "Dr. Meera Sharma",
    specialty: "Pediatrics",
    currentStatus: "Checked Out",
    lastAction: "2024-02-04 05:45 PM",
    checkInTime: "2024-02-04 08:30 AM",
    checkOutTime: "2024-02-04 05:45 PM",
    checkInMethod: "Biometric",
    checkOutMethod: "Biometric",
    location: "Pediatric Ward - Floor 2"
  },
  {
    id: "DOC008",
    name: "Dr. Vikram Singh",
    specialty: "Neurology",
    currentStatus: "Checked In",
    lastAction: "2024-02-05 08:45 AM",
    checkInTime: "2024-02-05 08:45 AM",
    checkInMethod: "NFC",
    location: "Neurology Department - Floor 5"
  },
  {
    id: "DOC009",
    name: "Dr. Sunita Patel",
    specialty: "Dermatology",
    currentStatus: "Checked Out",
    lastAction: "2024-02-04 04:30 PM",
    checkInTime: "2024-02-04 09:00 AM",
    checkOutTime: "2024-02-04 04:30 PM",
    checkInMethod: "QR",
    checkOutMethod: "NFC",
    location: "Skin Clinic - Floor 1"
  },
  {
    id: "DOC010",
    name: "Dr. Arjun Malhotra",
    specialty: "Gastroenterology",
    currentStatus: "Checked In",
    lastAction: "2024-02-05 08:00 AM",
    checkInTime: "2024-02-05 08:00 AM",
    checkInMethod: "Biometric",
    location: "GI Department - Floor 3"
  }
];

export function DoctorCheckInOut() {
  const getStatusColor = (status: string) => {
    return status === "Checked In"
      ? "bg-green-100 text-green-800 hover:bg-green-100"
      : "bg-slate-100 text-slate-800 hover:bg-slate-100";
  };

  const getMethodIcon = (method: string) => {
    switch (method) {
      case "NFC":
        return <CreditCard className="w-4 h-4" />;
      case "QR":
        return <QrCode className="w-4 h-4" />;
      case "Biometric":
        return <Fingerprint className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case "NFC":
        return "bg-blue-100 text-blue-800 hover:bg-blue-100";
      case "QR":
        return "bg-purple-100 text-purple-800 hover:bg-purple-100";
      case "Biometric":
        return "bg-amber-100 text-amber-800 hover:bg-amber-100";
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100";
    }
  };

  const checkedInCount = doctorCheckInData.filter(d => d.currentStatus === "Checked In").length;
  const checkedOutCount = doctorCheckInData.filter(d => d.currentStatus === "Checked Out").length;

  return (
    <div className="space-y-4">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">Total Doctors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{doctorCheckInData.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">Checked In</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{checkedInCount}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">Checked Out</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-600">{checkedOutCount}</div>
          </CardContent>
        </Card>
      </div>

      {/* Doctor Check-In/Out Table */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200">
          <h2 className="text-xl text-slate-900">Doctor Attendance</h2>
          <p className="text-sm text-slate-600 mt-1">
            Real-time doctor check-in/out status with authentication method
          </p>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Doctor ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Specialty</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Check-In Method</TableHead>
              <TableHead>Check-In Time</TableHead>
              <TableHead>Check-Out Method</TableHead>
              <TableHead>Check-Out Time</TableHead>
              <TableHead>Location</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {doctorCheckInData.map((doctor) => (
              <TableRow key={doctor.id}>
                <TableCell className="font-medium">{doctor.id}</TableCell>
                <TableCell>{doctor.name}</TableCell>
                <TableCell>{doctor.specialty}</TableCell>
                <TableCell>
                  <Badge className={getStatusColor(doctor.currentStatus)}>
                    {doctor.currentStatus}
                  </Badge>
                </TableCell>
                <TableCell>
                  {doctor.checkInMethod && (
                    <Badge className={getMethodColor(doctor.checkInMethod)}>
                      <span className="flex items-center gap-1">
                        {getMethodIcon(doctor.checkInMethod)}
                        {doctor.checkInMethod}
                      </span>
                    </Badge>
                  )}
                </TableCell>
                <TableCell>
                  {doctor.checkInTime && (
                    <div className="flex items-center gap-1 text-sm text-slate-600">
                      <Clock className="w-3 h-3" />
                      {doctor.checkInTime}
                    </div>
                  )}
                </TableCell>
                <TableCell>
                  {doctor.checkOutMethod && (
                    <Badge className={getMethodColor(doctor.checkOutMethod)}>
                      <span className="flex items-center gap-1">
                        {getMethodIcon(doctor.checkOutMethod)}
                        {doctor.checkOutMethod}
                      </span>
                    </Badge>
                  )}
                </TableCell>
                <TableCell>
                  {doctor.checkOutTime && (
                    <div className="flex items-center gap-1 text-sm text-slate-600">
                      <Clock className="w-3 h-3" />
                      {doctor.checkOutTime}
                    </div>
                  )}
                </TableCell>
                <TableCell className="text-sm">{doctor.location}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Legend */}
      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <h3 className="text-sm font-medium text-slate-900 mb-3">Authentication Methods</h3>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-slate-600">NFC Tag - Contactless card tap</span>
          </div>
          <div className="flex items-center gap-2">
            <QrCode className="w-4 h-4 text-purple-600" />
            <span className="text-sm text-slate-600">QR Scan - Mobile QR code verification</span>
          </div>
          <div className="flex items-center gap-2">
            <Fingerprint className="w-4 h-4 text-amber-600" />
            <span className="text-sm text-slate-600">Biometric - Fingerprint/Face recognition</span>
          </div>
        </div>
      </div>
    </div>
  );
}
