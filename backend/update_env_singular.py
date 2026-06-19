
import os
import re

ENV_FILE = ".env"

def update_env_target_phone(new_number):
    if not os.path.exists(ENV_FILE):
        print(f"Error: {ENV_FILE} not found.")
        return

    with open(ENV_FILE, "r") as f:
        content = f.read()

    # Regex for TARGET_PHONE_NUMBER (singular)
    pattern = r"TARGET_PHONE_NUMBER=['\"]?[\+0-9,\s]*['\"]?"
    replacement = f"TARGET_PHONE_NUMBER={new_number}"
    
    if re.search(r"^TARGET_PHONE_NUMBER=", content, re.MULTILINE):
        new_content = re.sub(pattern, replacement, content)
        print("Updated existing TARGET_PHONE_NUMBER.")
    else:
        new_content = content + f"\n{replacement}\n"
        print("Added new TARGET_PHONE_NUMBER.")

    with open(ENV_FILE, "w") as f:
        f.write(new_content)
    
    # Also ensure singular TWILIO_PHONE_NUMBER is correct if needed, but assuming user setup is okay.
    print(f"Successfully configured {ENV_FILE} with TARGET_PHONE_NUMBER={new_number}")

if __name__ == "__main__":
    update_env_target_phone("+919994196997")
