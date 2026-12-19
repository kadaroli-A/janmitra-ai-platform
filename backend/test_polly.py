"""Opt-in live check. Importing this file never contacts Polly."""

import argparse

from backend.app import AUDIO_DIR, generate_voice


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--allow-metered", action="store_true",
                        help="Authorize one live Polly synthesis on the configured account")
    args = parser.parse_args()
    if not args.allow_metered:
        parser.error("Use --allow-metered only if you want one live AWS synthesis")
    print(AUDIO_DIR / generate_voice("Welcome to the JanMitra demo."))


if __name__ == "__main__":
    main()
