"""Opt-in live check. Importing this file never contacts Bedrock."""

import argparse

from backend.app import ask_bedrock


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--allow-metered", action="store_true",
                        help="Authorize one live AWS model invocation on the configured account")
    args = parser.parse_args()
    if not args.allow_metered:
        parser.error("Use --allow-metered only if you want one live AWS invocation")
    print(ask_bedrock("What is the purpose of a public scheme catalog?", "en"))


if __name__ == "__main__":
    main()
