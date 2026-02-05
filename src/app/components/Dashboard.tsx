import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "./ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { LogOut, RefreshCw, Phone as PhoneIcon, UserCheck } from "lucide-react";
import { IVRSimulator } from "./IVRSimulator";
import { DoctorCheckInOut } from "./DoctorCheckInOut";
import { projectId, publicAnonKey } from "/utils/supabase/info";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

// Mock patient data
const mockPatients = [
  {
    id: "1",
    phone: "+91 98765 43210",
    name: "Rajesh Kumar",
    aadhar: "1234 5678 9012",
    purpose: "Regular Checkup",
    status: "Pending"
  },
  {
    id: "2",
    phone: "+91 87654 32109",
    name: "Priya Sharma",
    aadhar: "2345 6789 0123",
    purpose: "Emergency",
    status: "In Progress"
  },
  {
    id: "3",
    phone: "+91 76543 21098",
    name: "Amit Patel",
    aadhar: "3456 7890 1234",
    purpose: "Follow-up",
    status: "Completed"
  },
  {
    id: "4",
    phone: "+91 65432 10987",
    name: "Sunita Verma",
    aadhar: "4567 8901 2345",
    purpose: "Consultation",
    status: "Pending"
  },
  {
    id: "5",
    phone: "+91 54321 09876",
    name: "Vikram Singh",
    aadhar: "5678 9012 3456",
    purpose: "Lab Test",
    status: "Completed"
  },
  {
    id: "6",
    phone: "+91 43210 98765",
    name: "Meera Reddy",
    aadhar: "6789 0123 4567",
    purpose: "Emergency",
    status: "In Progress"
  }
];

interface IVRCall {
  id: string;
  phoneNumber: string;
  name: string;
  aadhar: string;
  visitType: string;
  action: "booking" | "cancelling";
  callStatus: "success" | "fail";
  timestamp: string;
}

export function Dashboard() {
  const navigate = useNavigate();
  const [ivrCalls, setIvrCalls] = useState<IVRCall[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("operatorLoggedIn");
    if (!isLoggedIn) {
      navigate("/");
    } else {
      fetchIVRCalls();
    }
  }, [navigate]);

  const fetchIVRCalls = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fefe718f/ivr/calls`,
        {
          headers: {
            "Authorization": `Bearer ${publicAnonKey}`,
          },
        }
      );
      const data = await response.json();
      if (data.success) {
        setIvrCalls(data.calls);
      } else {
        console.error("Failed to fetch IVR calls:", data.error);
      }
    } catch (error) {
      console.error("Error fetching IVR calls:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("operatorLoggedIn");
    localStorage.removeItem("operatorUid");
    navigate("/");
  };

  const handleRowClick = (patientId: string) => {
    navigate(`/patient/${patientId}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100";
      case "In Progress":
        return "bg-blue-100 text-blue-800 hover:bg-blue-100";
      case "Completed":
        return "bg-green-100 text-green-800 hover:bg-green-100";
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100";
    }
  };

  const getCallStatusColor = (status: string) => {
    return status === "success" 
      ? "bg-green-100 text-green-800 hover:bg-green-100" 
      : "bg-red-100 text-red-800 hover:bg-red-100";
  };

  const getActionColor = (action: string) => {
    return action === "booking"
      ? "bg-blue-100 text-blue-800 hover:bg-blue-100"
      : "bg-orange-100 text-orange-800 hover:bg-orange-100";
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl text-slate-900">Healthcare Logging System</h1>
            <p className="text-sm text-slate-600">
              Operator: {localStorage.getItem("operatorUid")}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <IVRSimulator onCallLogged={fetchIVRCalls} />
            <Button onClick={handleLogout} variant="outline">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <Tabs defaultValue="patients" className="space-y-4">
          <TabsList>
            <TabsTrigger value="patients">Patient Records</TabsTrigger>
            <TabsTrigger value="ivr-calls">
              <PhoneIcon className="w-4 h-4 mr-2" />
            Call Logs
            </TabsTrigger>
            <TabsTrigger value="doctor-checkin">
              <UserCheck className="w-4 h-4 mr-2" />
              Doctor Check In/Out
            </TabsTrigger>
          </TabsList>

          <TabsContent value="patients">
            <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
              <div className="p-4 border-b border-slate-200">
                <h2 className="text-xl text-slate-900">Patient Records</h2>
                <p className="text-sm text-slate-600 mt-1">
                  Click on any row to view detailed patient information
                </p>
              </div>
              
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Phone Number</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Aadhar</TableHead>
                    <TableHead>Purpose</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockPatients.map((patient) => (
                    <TableRow
                      key={patient.id}
                      onClick={() => handleRowClick(patient.id)}
                      className="cursor-pointer hover:bg-slate-50"
                    >
                      <TableCell>{patient.phone}</TableCell>
                      <TableCell>{patient.name}</TableCell>
                      <TableCell>{patient.aadhar}</TableCell>
                      <TableCell>{patient.purpose}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(patient.status)}>
                          {patient.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="ivr-calls">
            <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h2 className="text-xl text-slate-900">IVR Call Logs</h2>
                  <p className="text-sm text-slate-600 mt-1">
                    All incoming IVR calls with visit type and booking status
                  </p>
                </div>
                <Button onClick={fetchIVRCalls} variant="outline" size="sm" disabled={loading}>
                  <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
              </div>
              
              {ivrCalls.length === 0 ? (
                <div className="p-8 text-center text-slate-500">
                  <PhoneIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No IVR calls logged yet</p>
                  <p className="text-sm mt-1">Use the "Simulate IVR Call" button to test the system</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Phone Number</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Aadhar</TableHead>
                      <TableHead>Visit Type</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Call Status</TableHead>
                      <TableHead>Timestamp</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ivrCalls.map((call) => (
                      <TableRow key={call.id}>
                        <TableCell>{call.phoneNumber}</TableCell>
                        <TableCell>{call.name}</TableCell>
                        <TableCell>{call.aadhar}</TableCell>
                        <TableCell className="max-w-xs">
                          <span className="text-sm">{call.visitType}</span>
                        </TableCell>
                        <TableCell>
                          <Badge className={getActionColor(call.action)}>
                            {call.action === "booking" ? "Slot Booking" : "Slot Cancelling"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getCallStatusColor(call.callStatus)}>
                            {call.callStatus === "success" ? "Success" : "Failed"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-slate-600">
                          {formatTimestamp(call.timestamp)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </div>
          </TabsContent>

          <TabsContent value="doctor-checkin">
            <DoctorCheckInOut />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}