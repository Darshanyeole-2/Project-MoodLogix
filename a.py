from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager

def test_moodlogix_login():
    driver = webdriver.Chrome(ChromeDriverManager().install())
    try:
        # Open application
        driver.get("http://localhost:3000")
        
        # Click login button
        login_btn = WebDriverWait(driver, 10).until(
            EC.element_to_be_clickable((By.LINK_TEXT, "Login"))
        )
        login_btn.click()
        
        # Fill login form
        email_field = driver.find_element(By.NAME, "email")
        email_field.send_keys("test@example.com")
        
        password_field = driver.find_element(By.NAME, "password")
        password_field.send_keys("password123")
        
        # Submit form
        submit_btn = driver.find_element(By.XPATH, "//button[@type='submit']")
        submit_btn.click()
        
        # Verify successful login
        WebDriverWait(driver, 10).until(
            EC.presence_of_element_located((By.CLASS_NAME, "dashboard"))
        )
        
        print("✅ Login test passed!")
        
    finally:
        driver.quit()

# Run the test
test_moodlogix_login()