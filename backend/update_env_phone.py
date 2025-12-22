
import os
import re

ENV_FILE = ".env"

def update_env_phone_number(new_number):
    if not os.path.exists(ENV_FILE):
        print(f"Error: {ENV_FILE} not found.")
        return

    with open(ENV_FILE, "r") as f:
        content = f.read()

    # Regex to find TARGET_PHONE_NUMBERS assignment
    # This handles TARGET_PHONE_NUMBERS=+91..., TARGET_PHONE_NUMBERS="+91..."
    pattern = r"TARGET_PHONE_NUMBERS=['\"]?[\+0-9,\s]*['\"]?"
    replacement = f"TARGET_PHONE_NUMBERS={new_number}"
    
    if re.search(pattern, content):
        new_content = re.sub(pattern, replacement, content)
        print("Found and updating TARGET_PHONE_NUMBERS.")
    else:
        new_content = content + f"\n{replacement}\n"
        print("TARGET_PHONE_NUMBERS not found. Appending.")

    with open(ENV_FILE, "w") as f:
        f.write(new_content)
    
    print(f"Successfully updated {ENV_FILE} with {new_number}")

if __name__ == "__main__":
    update_env_phone_number("+919994196997")
