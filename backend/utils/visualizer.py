import pandas as pd
import plotly.express as px

def create_salary_plot(jobs):
    df = pd.DataFrame(jobs)
    df = df[df['salary'] != 'Not available']
    fig = px.box(df, y="salary", x="title", title="Salary Distribution per Role")
    return fig.to_html(full_html=False)

def create_location_plot(jobs):
    df = pd.DataFrame(jobs)
    fig = px.histogram(df, x="location", title="Job Distribution by Location")
    return fig.to_html(full_html=False)

def get_top_locations_plot(jobs):
    return create_location_plot(jobs)
