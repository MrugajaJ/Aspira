
import { useEffect, useState } from "react";
import { NavBar } from "@/components/NavBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { type LocationData, type SalaryDistribution } from "@/services/apiService";
import { useTheme } from "@/providers/ThemeProvider";

const mockData = {
  locationData: [
    { location: "San Francisco, CA", count: 256 },
    { location: "New York, NY", count: 212 },
    { location: "Austin, TX", count: 187 },
    { location: "Seattle, WA", count: 165 },
    { location: "Chicago, IL", count: 134 },
    { location: "Washington, DC", count: 122 }
  ],
  salaryDistribution: [
    { range: "$40K-$60K", count: 125 },
    { range: "$60K-$80K", count: 210 },
    { range: "$80K-$100K", count: 350 },
    { range: "$100K-$120K", count: 275 },
    { range: "$120K-$140K", count: 180 },
    { range: "$140K+", count: 95 }
  ],
  growthTrends: [
    { year: "2018", tech: 100, healthcare: 80, finance: 90, creative: 70 },
    { year: "2019", tech: 120, healthcare: 85, finance: 95, creative: 75 },
    { year: "2020", tech: 150, healthcare: 105, finance: 90, creative: 65 },
    { year: "2021", tech: 180, healthcare: 130, finance: 100, creative: 80 },
    { year: "2022", tech: 210, healthcare: 150, finance: 115, creative: 90 },
    { year: "2023", tech: 240, healthcare: 170, finance: 125, creative: 100 },
    { year: "2024", tech: 265, healthcare: 195, finance: 135, creative: 110 },
  ],
  industryDemand: [
    { name: "Technology", value: 35 },
    { name: "Healthcare", value: 25 },
    { name: "Finance", value: 20 },
    { name: "Creative", value: 15 },
    { name: "Education", value: 10 },
    { name: "Other", value: 5 },
  ]
};

// TODO: Replace this with actual API call when backend is available
const fetchInsightsData = async () => {
  // This would be an API call to your Python backend
  await new Promise(resolve => setTimeout(resolve, 1000));
  return mockData;
};

const InsightsPage = () => {
  const [locationData, setLocationData] = useState<LocationData[]>([]);
  const [salaryDistribution, setSalaryDistribution] = useState<SalaryDistribution[]>([]);
  const [growthTrends, setGrowthTrends] = useState<any[]>([]);
  const [industryDemand, setIndustryDemand] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { theme } = useTheme();

  // Colors for charts - theme adaptive
  const COLORS = theme === 'dark' 
    ? ["#38BDF8", "#818CF8", "#FB7185", "#34D399", "#A78BFA", "#F59E0B"] 
    : ["#0284C7", "#4F46E5", "#E11D48", "#059669", "#7C3AED", "#D97706"];

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchInsightsData();
        setLocationData(data.locationData);
        setSalaryDistribution(data.salaryDistribution);
        setGrowthTrends(data.growthTrends);
        setIndustryDemand(data.industryDemand);
      } catch (error) {
        console.error("Failed to load insights data:", error);
        toast.error("Failed to load insights data");
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      
      <main className="flex-1 container py-8 px-4 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Career Data Insights</h1>
          <p className="text-muted-foreground">
            Explore career trends, location concentrations, and salary distributions to make informed decisions.
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block relative w-16 h-16">
              <div className="absolute top-0 w-16 h-16 rounded-full border-4 border-primary opacity-25"></div>
              <div className="absolute top-0 w-16 h-16 rounded-full border-4 border-primary opacity-75 border-t-transparent animate-spin"></div>
            </div>
            <p className="mt-4 text-muted-foreground">Loading insights data...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="animate-fade-in chart-container">
              <CardHeader>
                <CardTitle>Salary Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={salaryDistribution}
                      margin={{ top: 10, right: 30, left: 20, bottom: 40 }}
                      className="chart-bar"
                    >
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="range" angle={-30} textAnchor="end" height={80} />
                      <YAxis />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px' }}
                        formatter={(value) => [`${value} jobs`, 'Count']}
                        labelFormatter={(label) => `Salary Range: ${label}`}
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

            <Card className="animate-fade-in chart-container" style={{ animationDelay: "100ms" }}>
              <CardHeader>
                <CardTitle>Top Job Locations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={locationData}
                      layout="vertical"
                      margin={{ top: 10, right: 30, left: 80, bottom: 10 }}
                      className="chart-bar"
                    >
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis type="number" />
                      <YAxis dataKey="location" type="category" width={120} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px' }}
                        formatter={(value) => [`${value} jobs`, 'Count']}
                        labelFormatter={(label) => `Location: ${label}`}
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

            <Card className="animate-fade-in chart-container" style={{ animationDelay: "200ms" }}>
              <CardHeader>
                <CardTitle>Industry Growth Trends (2018-2024)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={growthTrends}
                      margin={{ top: 10, right: 30, left: 20, bottom: 30 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="year" />
                      <YAxis />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px' }}
                      />
                      <Line type="monotone" dataKey="tech" stroke={COLORS[0]} activeDot={{ r: 8 }} name="Technology" strokeWidth={2} />
                      <Line type="monotone" dataKey="healthcare" stroke={COLORS[1]} name="Healthcare" strokeWidth={2} />
                      <Line type="monotone" dataKey="finance" stroke={COLORS[2]} name="Finance" strokeWidth={2} />
                      <Line type="monotone" dataKey="creative" stroke={COLORS[3]} name="Creative" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="animate-fade-in chart-container" style={{ animationDelay: "300ms" }}>
              <CardHeader>
                <CardTitle>Current Industry Demand</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={industryDemand}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        animationDuration={1000}
                      >
                        {industryDemand.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={COLORS[index % COLORS.length]} 
                            className="transition-all duration-300 hover:opacity-80"
                          />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px' }}
                        formatter={(value) => [`${value}%`, 'Market Share']} 
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
        
        <div className="mt-8 text-center">
          <Button 
            className="bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90 shadow-md"
            onClick={() => toast.info("Data export feature will be implemented in future updates.")}
          >
            Export Data (Coming Soon)
          </Button>
          <p className="text-xs text-muted-foreground mt-2">
            Data last updated: April 2025 • Source: Bureau of Labor Statistics
          </p>
        </div>
      </main>
    </div>
  );
};

export default InsightsPage;
