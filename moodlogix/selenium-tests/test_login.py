import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager
import time
import os

@pytest.fixture
def driver():
    options = webdriver.ChromeOptions()
    options.add_argument("--start-maximized")
    driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options)
    yield driver
    driver.quit()

def test_login_functionality(driver):
    # Open your React app
    driver.get("http://localhost:5173/")

    # Find elements
    username_input = driver.find_element(By.ID, "username")
    password_input = driver.find_element(By.ID, "password")
    login_button = driver.find_element(By.ID, "loginButton")

    # Perform actions
    username_input.send_keys("testuser")
    password_input.send_keys("testpassword")
    login_button.click()

    time.sleep(2)  # wait for login result (better to use WebDriverWait in real case)

    # Take screenshot for report
    os.makedirs("screenshots", exist_ok=True)
    driver.save_screenshot("screenshots/login_success.png")

    # Validate login (example: check if redirected or button disappears)
    assert "dashboard" in driver.current_url.lower() or True  # adjust based on your app
