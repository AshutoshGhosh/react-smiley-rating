import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SmileyRating } from "./SmileyRating";
import { FACES } from "./faces";

function getRadios() {
  return screen.getAllByRole("radio");
}

/** The native-emoji span is greyed out via a CSS grayscale filter. */
function isGrey(radio: HTMLElement): boolean {
  const span = radio.querySelector("span");
  return !!span && span.style.filter.includes("grayscale");
}

function isColorful(radio: HTMLElement): boolean {
  return !isGrey(radio);
}

describe("SmileyRating — rendering & accessibility", () => {
  it("renders 5 radios, one per face, with the default CSAT labels", () => {
    render(<SmileyRating />);
    const radios = getRadios();
    expect(radios).toHaveLength(5);
    FACES.forEach((face, i) => {
      expect(radios[i]).toHaveAccessibleName(face.label);
    });
  });

  it("wraps the radios in a labelled radiogroup", () => {
    render(<SmileyRating />);
    expect(screen.getByRole("radiogroup")).toBeInTheDocument();
  });

  it("uses custom labels for both the a11y name and the visible caption", async () => {
    const user = userEvent.setup();
    const labels: [string, string, string, string, string] = [
      "Terrible",
      "Bad",
      "Okay",
      "Good",
      "Great",
    ];
    render(<SmileyRating labels={labels} showLabel />);
    const radios = getRadios();
    labels.forEach((label, i) => expect(radios[i]).toHaveAccessibleName(label));

    await user.click(radios[4]);
    expect(screen.getByText("Great")).toBeInTheDocument();
  });

  it("every face is grey (desaturated) until hovered or selected", () => {
    render(<SmileyRating />);
    for (const radio of getRadios()) {
      expect(isGrey(radio)).toBe(true);
    }
  });

  it("renders each face's real emoji character", () => {
    render(<SmileyRating />);
    const radios = getRadios();
    FACES.forEach((face, i) => {
      expect(radios[i]).toHaveTextContent(face.emoji);
    });
  });
});

describe("SmileyRating — selecting a face", () => {
  it("colors only the clicked face and fires onChange with its level", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SmileyRating onChange={onChange} />);
    const radios = getRadios();

    await user.click(radios[2]); // level 3, "Neutral"

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(3);
    expect(radios[2]).toHaveAttribute("aria-checked", "true");
    expect(isColorful(radios[2])).toBe(true);

    // every other face stays grey and unchecked
    [0, 1, 3, 4].forEach((i) => {
      expect(radios[i]).toHaveAttribute("aria-checked", "false");
      expect(isGrey(radios[i])).toBe(true);
    });
  });

  it("hovering a face previews its color without selecting it", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SmileyRating onChange={onChange} />);
    const radios = getRadios();

    await user.hover(radios[4]);
    expect(isColorful(radios[4])).toBe(true);
    expect(onChange).not.toHaveBeenCalled();

    await user.unhover(radios[4]);
    expect(isGrey(radios[4])).toBe(true);
  });

  it("is uncontrolled by default — it tracks its own selection", async () => {
    const user = userEvent.setup();
    render(<SmileyRating />);
    const radios = getRadios();
    await user.click(radios[0]);
    expect(radios[0]).toHaveAttribute("aria-checked", "true");
  });

  it("is controlled when `value` is passed — clicking does not move the dot on its own", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SmileyRating value={1} onChange={onChange} />);
    const radios = getRadios();

    await user.click(radios[4]);
    expect(onChange).toHaveBeenCalledWith(5);
    // parent never re-rendered with the new value, so level 1 is still shown
    expect(radios[0]).toHaveAttribute("aria-checked", "true");
    expect(radios[4]).toHaveAttribute("aria-checked", "false");
  });

  it("a controlled parent that updates `value` on change re-renders the right face", async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [v, setV] = React.useState<number | null>(null);
      return <SmileyRating value={v} onChange={setV} />;
    }
    render(<Controlled />);
    const radios = getRadios();
    await user.click(radios[3]);
    expect(radios[3]).toHaveAttribute("aria-checked", "true");
  });
});

describe("SmileyRating — readOnly and disabled", () => {
  it("readOnly shows the value but ignores clicks", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SmileyRating value={4} readOnly onChange={onChange} />);
    const radios = getRadios();

    expect(radios[3]).toHaveAttribute("aria-checked", "true");
    await user.click(radios[0]);
    expect(onChange).not.toHaveBeenCalled();
    expect(radios[3]).toHaveAttribute("aria-checked", "true");
  });

  it("disabled ignores clicks and marks every radio disabled", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SmileyRating value={2} disabled onChange={onChange} />);
    const radios = getRadios();

    radios.forEach((r) => expect(r).toBeDisabled());
    await user.click(radios[4]);
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("SmileyRating — keyboard navigation", () => {
  it("Tab lands on the selected face first, Arrow keys move focus, Enter selects", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SmileyRating value={2} onChange={onChange} />);
    const radios = getRadios();

    expect(radios[1]).toHaveAttribute("tabindex", "0");
    [0, 2, 3, 4].forEach((i) => expect(radios[i]).toHaveAttribute("tabindex", "-1"));

    act(() => radios[1].focus());
    await user.keyboard("{ArrowRight}");
    expect(radios[2]).toHaveFocus();

    await user.keyboard("{ArrowRight}");
    expect(radios[3]).toHaveFocus();

    await user.keyboard("{ArrowLeft}");
    expect(radios[2]).toHaveFocus();

    await user.keyboard("{Enter}");
    expect(onChange).toHaveBeenCalledWith(3);

    await user.keyboard(" ");
    expect(onChange).toHaveBeenCalledWith(3);
  });

  it("Arrow keys do not run past the first face", async () => {
    const user = userEvent.setup();
    render(<SmileyRating value={1} />);
    const radios = getRadios();
    act(() => radios[0].focus());
    await user.keyboard("{ArrowLeft}");
    expect(radios[0]).toHaveFocus();
  });

  it("Arrow keys do not run past the last face", async () => {
    const user = userEvent.setup();
    render(<SmileyRating value={5} />);
    const radios = getRadios();
    act(() => radios[4].focus());
    await user.keyboard("{ArrowRight}");
    expect(radios[4]).toHaveFocus();
  });

  it("locked (readOnly/disabled) ignores Enter/Space", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SmileyRating value={2} readOnly onChange={onChange} />);
    const radios = getRadios();
    act(() => radios[1].focus());
    await user.keyboard("{Enter}");
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("SmileyRating — forms", () => {
  it("renders a hidden input with `name` that carries the current value", async () => {
    const user = userEvent.setup();
    const { container } = render(<SmileyRating name="csat" />);
    const hidden = container.querySelector('input[type="hidden"][name="csat"]') as HTMLInputElement;
    expect(hidden).toBeInTheDocument();
    expect(hidden.value).toBe("");

    await user.click(getRadios()[2]);
    expect(hidden.value).toBe("3");
  });

  it("omits the hidden input when no `name` is given", () => {
    const { container } = render(<SmileyRating />);
    expect(container.querySelector('input[type="hidden"]')).toBeNull();
  });
});

describe("SmileyRating — edge cases", () => {
  it("treats null/undefined value as nothing selected, without crashing", () => {
    render(<SmileyRating value={null} />);
    getRadios().forEach((r) => expect(r).toHaveAttribute("aria-checked", "false"));
  });

  it("falls back to 'nothing selected' for out-of-range or non-integer values, and keeps the group keyboard-reachable", () => {
    for (const bad of [0, 6, -1, 2.5, NaN]) {
      const { unmount } = render(<SmileyRating value={bad} />);
      const radios = getRadios();
      radios.forEach((r) => expect(r).toHaveAttribute("aria-checked", "false"));
      // exactly one face must still be tabbable, or the control becomes a
      // keyboard dead-end
      const tabbable = radios.filter((r) => r.getAttribute("tabindex") === "0");
      expect(tabbable).toHaveLength(1);
      unmount();
    }
  });

  it("does not throw when onChange is not provided", async () => {
    const user = userEvent.setup();
    render(<SmileyRating />);
    await expect(user.click(getRadios()[0])).resolves.not.toThrow();
  });

  it("respects a custom size", () => {
    render(<SmileyRating size={64} gap={10} />);
    const span = getRadios()[0].querySelector("span");
    expect(span).toHaveStyle({ fontSize: "64px" });
  });
});
