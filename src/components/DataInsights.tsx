
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { type LocationData, type SalaryDistribution } from "@/services/apiService";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface DataInsightsProps {
  locationData: LocationData[];
  salaryDistribution: SalaryDistribution[];
}

export const DataInsights = ({ locationData, salaryDistribution }: DataInsightsProps) => {
  const [showPanel, setShowPanel] = useState(false);

  // Colors for the charts
  const COLORS = ["#33C3F0", "#7E69AB", "#F97316", "#9b87f5", "#00A3C4", "#C2590E"];

  return (
    <div className="relative">
      {/* Toggle Button */}
      <Button
        onClick={() => setShowPanel(!showPanel)}
        variant="outline"
        size="sm"
        className={`fixed top-1/2 transform -translate-y-1/2 z-30 bg-background shadow-md border border-border 
          ${showPanel ? "right-[320px]" : "right-0"} transition-all duration-300`}
      >
        {showPanel ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </Button>
      
      {/* Sliding Panel */}
      <div 
        className={`fixed top-0 right-0 h-full w-[320px] bg-background border-l border-border shadow-xl 
          transform transition-transform duration-300 ease-in-out z-20 ${showPanel ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="h-full overflow-y-auto p-4">
          <h2 className="text-xl font-bold mb-4">Data Insights</h2>
          
          <Tabs defaultValue="salary" className="mb-6">
            <TabsList className="w-full">
              <TabsTrigger value="salary" className="flex-1">Salary</TabsTrigger>
              <TabsTrigger value="location" className="flex-1">Location</TabsTrigger>
            </TabsList>
            
            <TabsContent value="salary" className="mt-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Salary Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={salaryDistribution}
                        margin={{ top: 10, right: 10, left: 0, bottom: 30 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="range" angle={-45} textAnchor="end" height={60} />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="count" fill="#33C3F0" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="location" className="mt-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Top Locations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={locationData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="count"
                          nameKey="location"
                        >
                          {locationData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
          
          <Card className="mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Location Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="pb-1">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={locationData}
                    layout="vertical"
                    margin={{ top: 10, right: 10, left: 50, bottom: 10 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="location" type="category" width={100} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#7E69AB" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
