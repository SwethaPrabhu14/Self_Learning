import pandas as pd
import matplotlib.pyplot as plt
import matplotlib.patches as patches

df = pd.read_csv("/home/swetha/gitrepo/Full-Stack/Projects/Python/AQI/AQI_data.csv", encoding='utf-8', delimiter=',')
df.columns = df.columns.str.strip()

def plot_bar_chart():
    plt.figure(figsize=(10, 5))
    bars = plt.bar(df['City'], df['AQI'], color='skyblue', edgecolor='black')
    plt.title("Air Quality Index (AQI) by City", fontsize=16)
    plt.xlabel("City")
    plt.ylabel("AQI Value")

    for bar, value in zip(bars, df['AQI']):
        if value <= 50:
            bar.set_color('green')
        elif value <= 100:
            bar.set_color('yellow')
        elif value <= 200:
            bar.set_color('orange')
        elif value <= 300:
            bar.set_color('red')
        else:
            bar.set_color('maroon')

    for i, v in enumerate(df['AQI']):
        plt.text(i, v + 5, str(v), ha='center', fontsize=10)

    plt.tight_layout()
    plt.savefig("bar_chart.png")
    plt.close()

def plot_line_chart():
    plt.figure(figsize=(10, 4))
    plt.plot(df['City'], df['AQI'], marker='o', linestyle='-', color='teal')
    plt.title("AQI Trend Across Cities", fontsize=14)
    plt.xlabel("City")
    plt.ylabel("AQI Value")
    plt.grid(True, linestyle='--', alpha=0.5)
    plt.tight_layout()
    plt.savefig("line_chart.png")
    plt.close()

def plot_aqi_gauge(city_name):
    city_name = city_name.strip()
    city_data = df[df['City'].str.lower() == city_name.lower()]

    if city_data.empty:
        print(f"City '{city_name}' not found in data.")
        return

    aqi = city_data['AQI'].values[0]
    fig, ax = plt.subplots(figsize=(6, 3))
    ax.axis('off')
    ax.set_xlim(0, 400)
    ax.set_ylim(0, 1)

    zones = [
        (0, 50, 'green'),
        (51, 100, 'yellow'),
        (101, 200, 'orange'),
        (201, 300, 'red'),
        (301, 500, 'maroon')
    ]
    for start, end, color in zones:
        ax.add_patch(patches.Rectangle((start, 0.25), end-start, 0.5, color=color))

    ax.plot([aqi, aqi], [0.2, 0.8], color='black', linewidth=3)
    ax.text(aqi, 0.9, f"{aqi} ({city_name})", ha='center', fontsize=12)
    ax.set_title("AQI Level Indicator", fontsize=14)
    plt.tight_layout()
    plt.savefig("gauge_chart.png")
    plt.close()

plot_bar_chart()
plot_line_chart()
plot_aqi_gauge("Delhi")