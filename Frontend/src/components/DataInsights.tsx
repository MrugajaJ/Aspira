
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { type LocationData, type SalaryDistribution } from "@/services/apiService";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTheme } from "@/providers/ThemeProvider";

interface DataInsightsProps {
  locationData: LocationData[];
  salaryDistribution: SalaryDistribution[];
}

export const DataInsights = ({ locationData, salaryDistribution }: DataInsightsProps) => {
  const [showPanel, setShowPanel] = useState(false);
  const { theme } = useTheme();

  // Colors for the charts - theme adaptive
  const COLORS = theme === 'dark' 
    ? ["#38BDF8", "#818CF8", "#FB7185", "#34D399", "#A78BFA", "#F59E0B"] 
    : ["#0284C7", "#4F46E5", "#E11D48", "#059669", "#7C3AED", "#D97706"];

  return (
    <div className="relative">
      {/* Toggle Button */}
      <Button
        onClick={() => setShowPanel(!showPanel)}
        variant="outline"
        size="sm"
        className={`fixed top-1/2 transform -translate-y-1/2 z-30 bg-background/80 backdrop-blur-sm shadow-md border border-border 
          ${showPanel ? "right-[320px]" : "right-0"} transition-all duration-300 hover:bg-accent/20`}
      >
        {showPanel ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </Button>
      
      {/* Sliding Panel */}
      <div 
        className={`fixed top-0 right-0 h-full w-[320px] bg-background/80 backdrop-blur-md border-l border-border shadow-xl 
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
              <Card className="chart-container">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Salary Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={salaryDistribution}
                        margin={{ top: 10, right: 10, left: 0, bottom: 30 }}
                        className="chart-bar"
                      >
                        <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                        <XAxis dataKey="range" angle={-45} textAnchor="end" height={60} />
                        <YAxis />
                        <Tooltip 
                          contentStyle={{ borderRadius: '8px' }}
                          formatter={(value) => [`${value} jobs`, 'Count']}
                        />
                        <Bar 
                          dataKey="count" 
                          fill={COLORS[0]} 
                          radius={[4, 4, 0, 0]}
                          className="chart-bar"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="location" className="mt-4">
              <Card className="chart-container">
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
                          animationDuration={1000}
                        >
                          {locationData.map((entry, index) => (
                            <Cell 
                              key={`cell-${index}`} 
                              fill={COLORS[index % COLORS.length]} 
                              className="transition-all duration-300 hover:opacity-80"
                            />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ borderRadius: '8px' }}
                          formatter={(value, name) => [`${value} jobs`, name]}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
          
          <Card className="mb-4 chart-container">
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
                    className="chart-bar"
                  >
                    <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                    <XAxis type="number" />
                    <YAxis dataKey="location" type="category" width={100} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px' }}
                      formatter={(value) => [`${value} jobs`, 'Count']}
                    />
                    <Bar 
                      dataKey="count" 
                      fill={COLORS[1]} 
                      radius={[0, 4, 4, 0]}
                      className="chart-bar"
                    />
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
