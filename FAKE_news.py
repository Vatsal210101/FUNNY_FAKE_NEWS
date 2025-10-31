import random
"""Random headline generator with interactive category selection.

This script groups subjects into categories and allows the user to
pick which categories to use when generating random "BREAKING NEWS" headlines.
"""


# Subject categories (cleaned and normalized)
SUBJECT_CATEGORIES = {
    "People": [
        "Shahrukh Khan",
        "Virat Kohli",
        "Nirmala Sitharaman",
        "Prime Minister Modi",
        "Auto Rickshaw Driver from Delhi",
    ],
    "Animals": [
        "A Mumbai cat",
        "A group of monkeys",
        "A stray dog",
    ],
    "Events": [
        "During an IPL match",
        "At the Red Fort",
        "At India Gate",
        "At the Ganga ghat",
    ],
    "Funny": [
        "A plot of samosas",
        "An enthusiastic street vendor",
    ],
}


ACTIONS = [
    "launches",
    "announces",
    "visits",
    "performs",
    "celebrates",
    "orders",
    "declares",
    "criticizes",
    "apologizes",
    "donates",
    "surprises",
    "reveals",
    "signs",
    "proposes",
    "hosts",
    "attends",
    "wins",
    "loses",
    "is arrested",
    "files a lawsuit",
    "invests in",
    "endorses",
    "speaks about",
    "tweets about",
    "breaks a record",
]


PLACES = [
    "at the Red Fort",
    "in a Mumbai local train",
    "inside parliament",
    "at the Ganga ghat",
    "during an IPL match",
    "near India Gate",
]


def generate_headline_from_lists(subjects, actions, places):
    """Return a single formatted headline chosen from provided lists.

    Args:
        subjects (list[str]): candidate subjects (must be non-empty)
        actions (list[str]): candidate actions (must be non-empty)
        places (list[str]): candidate places (must be non-empty)

    Returns:
        str: formatted headline
    """
    if not subjects or not actions or not places:
        raise ValueError("subjects, actions and places must be non-empty lists")
    subject = random.choice(subjects).strip()
    action = random.choice(actions).strip()
    place = random.choice(places).strip()
    # Normalize spacing/casing; subject may already be title-cased in lists
    return f"BREAKING NEWS: {subject} {action} {place}"


def choose_categories_interactive(categories):
    """Interactively let the user choose categories and optional custom subjects.

    Returns a flat list of selected subjects.
    """
    names = list(categories.keys())
    while True:
        print("\nAvailable categories:")
        for i, n in enumerate(names, start=1):
            print(f"  {i}. {n} ({len(categories[n])} items)")
        print("  a. All categories")
        print("  c. Add custom subject")
        choice = input("Choose categories (e.g. 1,3) or 'a' for all, 'c' to add: ").strip()
        if not choice:
            print("Please enter a selection.")
            continue
        if choice.lower() == "a":
            selected = [s for lst in categories.values() for s in lst]
            break
        if choice.lower() == "c":
            custom = input("Enter a custom subject to add: ").strip()
            if custom:
                # add as single-item selection
                selected = [custom.title()]
                break
            else:
                print("No subject entered.")
                continue
        # parse comma-separated numbers
        parts = [p.strip() for p in choice.split(",") if p.strip()]
        picked = []
        valid = True
        for p in parts:
            if not p.isdigit():
                valid = False
                break
            idx = int(p) - 1
            if idx < 0 or idx >= len(names):
                valid = False
                break
            picked.extend(categories[names[idx]])
        if not valid or not picked:
            print("Invalid selection — try again.")
            continue
        selected = picked
        break
    return selected


def main():
    print("Welcome — random headline generator.")
    selected_subjects = choose_categories_interactive(SUBJECT_CATEGORIES)
    try:
        while True:
            print("\n" + generate_headline_from_lists(selected_subjects, ACTIONS, PLACES))
            user_input = input("\nPress Enter for new headline, 'c' to change categories, or 'q' to quit: ").strip().lower()
            if user_input in ("q", "quit", "exit"):
                break
            if user_input in ("c", "change"):
                selected_subjects = choose_categories_interactive(SUBJECT_CATEGORIES)
                continue
            # any other input (including empty) -> generate new headline
    except KeyboardInterrupt:
        print("\nInterrupted by user.")
    print("Thank you for using this.")


if __name__ == "__main__":
    main()