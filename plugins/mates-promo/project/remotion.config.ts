import { Config } from "@remotion/cli/config";

// Cloud sandbox: use the preinstalled Chrome headless shell. On a Mac, remove
// this line and Remotion will download its own browser.
Config.setBrowserExecutable("/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell");
Config.setChromiumOpenGlRenderer("angle");
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(95);
Config.setConcurrency(2);
