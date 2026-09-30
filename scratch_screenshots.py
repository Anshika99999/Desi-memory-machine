import time
import os
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By

options = Options()
options.add_argument('--headless=new')
options.add_argument('--window-size=1280,950')
options.add_argument('--disable-gpu')

try:
    driver = webdriver.Chrome(options=options)
    driver.get('http://localhost:3000')
    time.sleep(2)
    os.makedirs('screenshots', exist_ok=True)
    driver.save_screenshot('screenshots/closed_desktop.png')
    print('1. Saved screenshots/closed_desktop.png')

    # Click OPEN THE MEMORY MACHINE using JS click
    btn = driver.find_element(By.XPATH, "//button[contains(., 'OPEN THE MEMORY MACHINE')]")
    driver.execute_script("arguments[0].click();", btn)
    time.sleep(2)
    driver.save_screenshot('screenshots/open_desktop.png')
    print('2. Saved screenshots/open_desktop.png')

    # Click on the Philips Radio to open Scrapbook page
    radio = driver.find_element(By.XPATH, "//div[@aria-label='Open Memory: The Red Philips Valve Radio & Sunday Rangoli']")
    driver.execute_script("arguments[0].click();", radio)
    time.sleep(2)
    driver.save_screenshot('screenshots/scrapbook_spread.png')
    print('3. Saved screenshots/scrapbook_spread.png')

    # Click BAND KARO to return
    close_btn = driver.find_element(By.XPATH, "//button[contains(., 'BAND KARO')]")
    driver.execute_script("arguments[0].click();", close_btn)
    time.sleep(1)

    # Click THE DRAWER tab in navigation
    drawer_tab = driver.find_element(By.XPATH, "//button[contains(., 'THE DRAWER')]")
    driver.execute_script("arguments[0].click();", drawer_tab)
    time.sleep(1.5)
    driver.save_screenshot('screenshots/memory_drawer.png')
    print('4. Saved screenshots/memory_drawer.png')

    # Click STICKER PACK tab in navigation
    stk_tab = driver.find_element(By.XPATH, "//button[contains(., 'STICKERS')]")
    driver.execute_script("arguments[0].click();", stk_tab)
    time.sleep(1.5)
    driver.save_screenshot('screenshots/sticker_pack_viewer.png')
    print('5. Saved screenshots/sticker_pack_viewer.png')

    # Click RANDOM tab in navigation
    rand_tab = driver.find_element(By.XPATH, "//button[contains(., 'RANDOM')]")
    driver.execute_script("arguments[0].click();", rand_tab)
    time.sleep(1.5)
    driver.save_screenshot('screenshots/random_memory.png')
    print('6. Saved screenshots/random_memory.png')

    # Test Mobile Viewport
    driver.set_window_size(390, 844)
    mach_tab = driver.find_element(By.XPATH, "//button[contains(., 'MACHINE')]")
    driver.execute_script("arguments[0].click();", mach_tab)
    time.sleep(1.5)
    driver.save_screenshot('screenshots/mobile_view.png')
    print('7. Saved screenshots/mobile_view.png')

    driver.quit()
    print('ALL 7 SCREENSHOTS CAPTURED PERFECTLY!')
except Exception as e:
    print('Error during selenium capture:', e)
