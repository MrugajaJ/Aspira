import streamlit as st
from backend.utils.process import process_query

st.title("Career Explorer")
query = st.text_input("What career are you curious about?")

if query:
    result = process_query(query)

    st.subheader("Top Career Suggestions")
    for item in result["career_suggestions"]:
        st.markdown(f"**{item['title']}** - {item['location']}")
        st.write(f"Salary: {item['salary']}")
        st.write(f"Why this role? {item['description']}")

    st.subheader("Visual Insights")
    st.components.v1.html(result["visualizations"]["salary_distribution"], height=400)
    st.components.v1.html(result["visualizations"]["location_distribution"], height=400)
