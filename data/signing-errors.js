/* 由 IPAFuse 仓库的 scripts/oss-promo/build-signing-errors.mjs 生成；数据源与授权见 README。 */
window.SIGNING_ERRORS = [
  {
    "slug": "unable-to-install",
    "group": "install",
    "title": {
      "zh": "安装 iPhone 应用时提示「无法安装 App」怎么办？",
      "en": "Fix \"Unable to Install App\" on iPhone"
    },
    "symptom": {
      "zh": "安装阶段弹出「无法安装此 App」（Unable to Install App），有时附带「无法验证其完整性」。",
      "en": "During installation iOS shows \"Unable to Install App\", sometimes followed by the \"integrity could not be verified\" line."
    },
    "keywords": [
      "unable to install app",
      "unable to install",
      "cannot install app",
      "无法安装",
      "无法安装app",
      "无法安装此app",
      "装不上"
    ],
    "detail": {
      "symptom": {
        "zh": "安装阶段弹出「无法安装此 App」（英文系统为 \"Unable to Install App\"），有时紧跟一行「无法安装此 App，因为无法验证其完整性」。部分签名工具（Feather、ESign、AltStore 等）在安装一步转圈后直接报失败；具体按钮与文案因工具和 iOS 版本而异（未实测）。",
        "en": "During installation, iOS shows \"Unable to Install App\", sometimes followed by the line \"This app cannot be installed because its integrity could not be verified\". Some signing tools (Feather, ESign, AltStore and others) just spin at the install step and then report a failure; the exact buttons and wording vary by tool and iOS version (not verified on-device)."
      },
      "causes": {
        "zh": [
          "描述文件不包含这台设备的 UDID——设备未登记时第一次安装就会失败。",
          "P12 与描述文件不配套：混用了两次交付的文件（常见于补发之后）。",
          "证书已被 Apple 撤销（掉签）：新安装全部失败，已装应用也打不开。",
          "IPA 损坏、包含加密内容或签名不完整。",
          "设备剩余空间不足（不确定——未实测）。",
          "IPA 与这台设备的 iOS 版本不兼容（不确定——未实测）。"
        ],
        "en": [
          "The provisioning profile does not include this device's UDID — an unregistered device fails on the very first install.",
          "The P12 and the profile do not match: files from two different deliveries got mixed (common after a replacement).",
          "The certificate has been revoked by Apple (a \"revoked\" certificate): every new install fails, and already-installed apps stop opening too.",
          "The IPA is damaged, still encrypted, or incompletely signed.",
          "The device is low on free storage (uncertain — not verified).",
          "The IPA requires an iOS version this device does not run (uncertain — not verified)."
        ]
      },
      "diagnosis": {
        "zh": [
          "先核对 UDID：用 Mac「访达」或获取 UDID 页面读出本机完整 UDID，与订单登记的值逐位对比。",
          "看同一张证书签的其他应用能否安装：都不能装 → 多半是证书问题；只有这一个 IPA 失败 → 多半是 IPA 本身。",
          "用原始未修改的 IPA 重新签名一次，排除「上次签名不完整」。"
        ],
        "en": [
          "Check the UDID first: read the device's full UDID with Finder on a Mac or a UDID capture page, then compare it digit by digit with the value registered on the order.",
          "Try installing other apps signed with the same certificate. If none of them install, the certificate is the likely problem; if only this one IPA fails, the IPA itself is the likely problem.",
          "Re-sign an unmodified original IPA once, to rule out an incomplete signature from the previous attempt."
        ]
      },
      "freeFix": {
        "zh": [
          "用免费 Apple 账户的自签路径（AltStore、SideStore、Sideloadly 等）重签原始 IPA，先确认安装链路没问题。",
          "签名时保持原始 Bundle ID，不要开启「注入插件」等附加选项。",
          "重新下载官方 IPA，确认文件完整。"
        ],
        "en": [
          "Re-sign the original IPA through the free Apple account path (AltStore, SideStore, Sideloadly and similar) to confirm the install chain works.",
          "Keep the original bundle ID when signing, and leave options such as tweak injection off.",
          "Download the original IPA again and confirm the file is complete."
        ]
      },
      "newCertificate": {
        "zh": "下单时 UDID 填错（登记后不能更改）或证书已掉签时，需要按退款/补发流程重新获取证书。其余情况先修 IPA 与签名设置即可，不必换证书。",
        "en": "If the UDID was entered wrong at purchase (it cannot be changed after registration) or the certificate has been revoked, you need a replacement through the refund/reissue process. Every other cause is fixed by repairing the IPA or the signing settings, not by a new certificate."
      },
      "verifiedIosVersions": [],
      "verifiedNote": {
        "zh": "尚未验证。",
        "en": "Not yet verified on a real device."
      }
    },
    "sources": [
      {
        "title": "Apple Developer: TN3125 Inside Code Signing: Provisioning Profiles",
        "url": "https://developer.apple.com/documentation/technotes/tn3125-inside-code-signing-provisioning-profiles"
      },
      {
        "title": "Apple Support: Install custom enterprise apps on iOS",
        "url": "https://support.apple.com/en-us/118254"
      }
    ],
    "relatedHelp": [
      "integrity-could-not-be-verified",
      "get-udid-iphone"
    ],
    "helpLinks": {
      "zh": [
        "https://ipafuse.com/zh/help/integrity-could-not-be-verified",
        "https://ipafuse.com/zh/help/get-udid-iphone"
      ],
      "en": [
        "https://ipafuse.com/en/help/integrity-could-not-be-verified",
        "https://ipafuse.com/en/help/get-udid-iphone"
      ]
    }
  },
  {
    "slug": "integrity-not-verified",
    "group": "install",
    "title": {
      "zh": "安装 IPA 提示「无法验证其完整性」怎么办？",
      "en": "Fix \"This app cannot be installed because its integrity could not be verified\""
    },
    "symptom": {
      "zh": "「无法安装此 App，因为无法验证其完整性」/ \"This app cannot be installed because its integrity could not be verified\"。",
      "en": "iOS says \"This app cannot be installed because its integrity could not be verified\" and nothing gets installed."
    },
    "keywords": [
      "integrity could not be verified",
      "this app cannot be installed",
      "无法验证其完整性",
      "无法安装此app因为无法验证其完整性",
      "ipa integrity"
    ],
    "detail": {
      "symptom": {
        "zh": "iOS 弹出「无法安装此 App，因为无法验证其完整性」（\"This app cannot be installed because its integrity could not be verified\"），通常跟在「无法安装」弹窗后出现。什么都没装上，其他应用与数据不受影响。",
        "en": "iOS says \"This app cannot be installed because its integrity could not be verified\", usually right after the \"Unable to Install\" popup. Nothing gets installed, so your other apps and data are not affected."
      },
      "causes": {
        "zh": [
          "描述文件不包含这台 iPhone 的 UDID（复制自其他设备、误填序列号/IMEI、旧证书装到新手机）。",
          "P12 和描述文件不配套（两次交付的文件混用）。",
          "证书已掉签：新安装失败，同时已装应用也打不开。",
          "IPA 损坏、签名不完整或包含加密内容。",
          "描述文件不允许这个 Bundle ID，或缺少应用申请的能力（不确定——取决于具体 IPA，未实测）。"
        ],
        "en": [
          "The profile does not include this iPhone's UDID (copied from another device, a serial number or IMEI entered by mistake, or an old certificate used on a new phone).",
          "The P12 and the profile do not match (files from two different deliveries mixed).",
          "The certificate has been revoked: new installs fail and already-installed apps also stop opening.",
          "The IPA is damaged, incompletely signed, or still encrypted.",
          "The profile does not allow this bundle ID, or lacks a capability the app requests (uncertain — depends on the IPA, not verified)."
        ]
      },
      "diagnosis": {
        "zh": [
          "先核对订单登记的 UDID 与这台设备是否一致（怎么查、怎么对比见相关帮助文章）。",
          "接着确认 P12 与描述文件来自同一次交付。",
          "再查询订单证书状态，排除掉签。",
          "然后用原始 IPA 的新副本重签，关闭「注入插件」等附加选项。",
          "最后检查签名时是否改过 Bundle ID。"
        ],
        "en": [
          "First compare the UDID registered on the order with this device (how to find and compare it: see the related help article).",
          "Next, confirm the P12 and the profile came from the same delivery.",
          "Then look up the certificate status on the order to rule out a revocation.",
          "After that, re-sign a fresh copy of the original IPA with options such as tweak injection turned off.",
          "Finally, check whether the bundle ID was changed during signing."
        ]
      },
      "freeFix": {
        "zh": [
          "用免费 Apple 账户的自签路径（AltStore、SideStore、Sideloadly 等）重签原始 IPA，逐项排除上面的原因。",
          "在签名工具里删除旧证书，避免工具选错配对文件。"
        ],
        "en": [
          "Re-sign the original IPA through the free Apple account path (AltStore, SideStore, Sideloadly and similar), ruling out the causes above one by one.",
          "Remove old certificates from your signing tool so it cannot pick the wrong pair."
        ]
      },
      "newCertificate": {
        "zh": "UDID 填错（登记后不能更改，需要走补发/退款流程）或证书掉签（保修期内免费补发——站点帮助口径）时才需要；其余原因修复签名设置即可。",
        "en": "Only a wrong UDID (it cannot be changed after registration, so the refund/reissue process applies) or a revoked certificate (free replacement within the plan's warranty — site policy) needs new files. Everything else is fixed in the signing settings."
      },
      "verifiedIosVersions": [],
      "verifiedNote": {
        "zh": "尚未验证。",
        "en": "Not yet verified on a real device."
      }
    },
    "sources": [
      {
        "title": "Apple Developer: TN3125 Inside Code Signing: Provisioning Profiles",
        "url": "https://developer.apple.com/documentation/technotes/tn3125-inside-code-signing-provisioning-profiles"
      },
      {
        "title": "Apple Developer: Certificates",
        "url": "https://developer.apple.com/support/certificates/"
      }
    ],
    "relatedHelp": [
      "integrity-could-not-be-verified",
      "p12-mobileprovision-explained"
    ],
    "helpLinks": {
      "zh": [
        "https://ipafuse.com/zh/help/integrity-could-not-be-verified",
        "https://ipafuse.com/zh/help/p12-mobileprovision-explained"
      ],
      "en": [
        "https://ipafuse.com/en/help/integrity-could-not-be-verified",
        "https://ipafuse.com/en/help/p12-mobileprovision-explained"
      ]
    }
  },
  {
    "slug": "application-verification-failed",
    "group": "install",
    "title": {
      "zh": "安装时提示「应用验证失败」（Application Verification Failed）怎么办？",
      "en": "Fix \"Application Verification Failed\" during installation"
    },
    "symptom": {
      "zh": "部分侧载工具在安装阶段报「应用验证失败」/ \"Application verification failed\"，可能附带错误代码。",
      "en": "Some sideloading tools report \"Application verification failed\" at the install step, sometimes with an error code."
    },
    "keywords": [
      "application verification failed",
      "app verification failed",
      "应用验证失败",
      "验证失败",
      "installation failed"
    ],
    "detail": {
      "symptom": {
        "zh": "部分侧载工具在安装阶段报「应用验证失败」（\"Application verification failed\"），可能附带错误代码；不同工具显示的代码不同（未实测）。设备上可能同时弹出「无法安装」。注意：这是安装/校验阶段的报错，与装好之后打开时的「无法验证 App」不是同一个提示。",
        "en": "Some sideloading tools report \"Application verification failed\" at the install step, sometimes with an error code; the codes shown differ between tools (not verified on-device). The device may also show \"Unable to Install\" at the same time. Note: this is an installation/check-stage error, not the same message as \"Unable to Verify App\", which appears when you open an already installed app."
      },
      "causes": {
        "zh": [
          "签名后的 IPA 没有通过设备校验：证书或描述文件与这台设备不匹配（UDID 缺失、文件不配套）。",
          "IPA 被二次修改，或签名不完整（原始文件被替换、传输不完整）。",
          "描述文件已过期或证书已掉签（不确定——需查订单确认）。",
          "IPA 与这台设备的 iOS 版本不兼容（不确定——未实测）。"
        ],
        "en": [
          "The signed IPA did not pass the device's check: the certificate or profile does not match this device (missing UDID, mismatched file pair).",
          "The IPA was modified after signing, or the signature is incomplete (the original file was replaced, or the transfer was incomplete).",
          "The profile has expired or the certificate has been revoked (uncertain — check the order to confirm).",
          "The IPA requires an iOS version this device does not run (uncertain — not verified)."
        ]
      },
      "diagnosis": {
        "zh": [
          "用原始未修改的 IPA 重新签名安装一次，排除 IPA 本身的问题。",
          "在签名工具里确认所选证书与描述文件成对、描述文件覆盖本机 UDID。",
          "记下工具给出的完整错误代码再对照文档；目前各签名工具没有统一的错误代码对照表，Apple 也未在文档中说明这些代码（不要从代码反推结论）。"
        ],
        "en": [
          "Re-sign and install an unmodified original IPA once, to rule out a problem with the IPA itself.",
          "In the signing tool, confirm the selected certificate and profile are a pair and that the profile covers this device's UDID.",
          "Record the tool's full error code before looking it up. There is no unified error-code table across signing tools, and Apple does not document these codes — do not draw conclusions from the code alone."
        ]
      },
      "freeFix": {
        "zh": [
          "用免费 Apple 账户的自签路径重签原始 IPA；签名时不要修改 Bundle ID，也不要开启「注入插件」等附加选项（是否有效未实测）。"
        ],
        "en": [
          "Re-sign the original IPA through the free Apple account path. Keep the original bundle ID and leave options such as tweak injection off (effectiveness not verified on-device)."
        ]
      },
      "newCertificate": {
        "zh": "确认描述文件与设备或应用不匹配（UDID 填错、文件不配套、掉签），且重签后仍然失败时，需要与订单匹配的新证书文件。",
        "en": "If the profile turns out not to match the device or the app (wrong UDID, mismatched file pair, revocation) and re-signing still fails, you need new certificate files that match the order."
      },
      "verifiedIosVersions": [],
      "verifiedNote": {
        "zh": "尚未验证。",
        "en": "Not yet verified on a real device."
      }
    },
    "sources": [
      {
        "title": "Apple Developer: TN3125 Inside Code Signing: Provisioning Profiles",
        "url": "https://developer.apple.com/documentation/technotes/tn3125-inside-code-signing-provisioning-profiles"
      },
      {
        "title": "Apple Developer: Certificates",
        "url": "https://developer.apple.com/support/certificates/"
      }
    ],
    "relatedHelp": [
      "integrity-could-not-be-verified",
      "sideloaded-app-crashes-on-launch"
    ],
    "helpLinks": {
      "zh": [
        "https://ipafuse.com/zh/help/integrity-could-not-be-verified",
        "https://ipafuse.com/zh/help/sideloaded-app-crashes-on-launch"
      ],
      "en": [
        "https://ipafuse.com/en/help/integrity-could-not-be-verified",
        "https://ipafuse.com/en/help/sideloaded-app-crashes-on-launch"
      ]
    }
  },
  {
    "slug": "install-error-code-0xe800801c",
    "group": "install",
    "title": {
      "zh": "安装应用报错误码 0xE800801C / 0xE800801D / 0xE8008018 是什么意思？",
      "en": "Install error codes 0xE800801C / 0xE800801D / 0xE8008018"
    },
    "symptom": {
      "zh": "电脑端工具（Xcode、Apple Configurator、cfgutil 等）安装 IPA 失败并显示 0xE800801C 一类错误码。",
      "en": "A computer-side tool (Xcode, Apple Configurator, cfgutil and similar) fails to install an IPA and shows an error code such as 0xE800801C."
    },
    "keywords": [
      "0xe800801c",
      "0xe800801d",
      "0xe8008018",
      "e800801c",
      "e800801d",
      "e8008018",
      "error code",
      "错误码",
      "xcode 无法安装",
      "cfgutil"
    ],
    "detail": {
      "symptom": {
        "zh": "用电脑端工具安装 IPA 失败，错误信息附带形如 0xE800801C、0xE800801D、0xE8008018 的错误码。常见于 Xcode 的 Devices and Simulators、Apple Configurator、cfgutil、ideviceinstaller 等工具；部分手机端签名工具的详情里也会显示类似代码（各工具显示方式不同，未实测）。\n先说结论：**Apple 没有在公开文档里逐个解释这些错误码的含义。**网上流传的对应关系（例如「0xE800801C = 描述文件校验失败」）属于社区经验总结：Apple 既没有证实，本站也没有真机验证过。本条目不把这些说法当作确定结论，只告诉你怎么稳妥排查。",
        "en": "Installing an IPA from a computer-side tool fails with an error code such as 0xE800801C, 0xE800801D or 0xE8008018. This is common with Xcode's Devices and Simulators, Apple Configurator, cfgutil and ideviceinstaller; some on-device signing tools also show similar codes in their details (display differs per tool, not verified on-device).\nUp front: **Apple does not document the meaning of these codes individually.** The mappings circulating online (for example \"0xE800801C = profile validation failed\") are community-compiled experience: Apple has neither confirmed them, nor has this site verified them on a device. This page treats them as unconfirmed and shows you how to troubleshoot reliably instead."
      },
      "causes": {
        "zh": [
          "社区普遍把 0xE800801C 与「描述文件校验不通过」联系在一起：UDID 不在描述文件里、描述文件过期或证书已掉签、签名与描述文件不一致（社区常见说法——Apple 未在文档中说明，本站未实测）。",
          "0xE800801D、0xE8008018 也常被报告为签名/校验类失败，具体边界同样没有可靠出处（社区常见说法）。",
          "和其他安装失败一样，IPA 损坏或 iOS 版本不兼容也可能以错误码形式出现（未实测）。"
        ],
        "en": [
          "The community commonly links 0xE800801C to a failed profile check: the UDID is not in the profile, the profile has expired or the certificate has been revoked, or the signature does not match the profile (a common community claim — Apple does not explain it in any document, and this site has not verified it).",
          "0xE800801D and 0xE8008018 are also frequently reported as signing/validation failures, with equally unverifiable boundaries (a common community claim).",
          "As with any install failure, a damaged IPA or an iOS version mismatch can also surface as an error code (not verified)."
        ]
      },
      "diagnosis": {
        "zh": [
          "不要从错误码反推结论：不把任何错误码当作确定的诊断依据，按下面的通用顺序排查。",
          "核对设备 UDID 是否登记在描述文件里（与订单登记值逐位对比）。",
          "确认 P12 与描述文件是同一次交付的配对文件。",
          "查询订单证书状态，排除掉签。",
          "用原始 IPA 重签一次，保持原始 Bundle ID。",
          "保存完整的错误文字（不只是数字码），连同工具名称与版本一起记下来；向客服或社区提问时这些信息比错误码本身有用。"
        ],
        "en": [
          "Do not reverse-engineer the code: treat no error code as a confirmed diagnosis and work through the general checks below instead.",
          "Check that the device's UDID is registered in the profile (compare digit by digit with the order).",
          "Confirm the P12 and the profile are the paired files from one delivery.",
          "Look up the certificate status on the order to rule out a revocation.",
          "Re-sign the original IPA once, keeping the original bundle ID.",
          "Keep the full error text (not just the numeric code) together with the tool name and version; when you ask support or the community, that context is more useful than the code itself."
        ]
      },
      "freeFix": {
        "zh": [
          "用免费 Apple 账户的自签路径重签原始 IPA。如果免费路径装得上、付费证书装不上，问题基本落在证书/描述文件一侧；两边都装不上，问题多半在 IPA。",
          "签名时保持原始 Bundle ID，关闭「注入插件」等附加选项。"
        ],
        "en": [
          "Re-sign the original IPA through the free Apple account path. If the free path installs and the paid certificate does not, the problem is almost certainly on the certificate/profile side; if neither installs, the IPA itself is the likely cause.",
          "Keep the original bundle ID when signing, and leave options such as tweak injection off."
        ]
      },
      "newCertificate": {
        "zh": "只有按通用流程排查后确认描述文件与设备/应用不匹配（UDID 填错、文件不配套、证书掉签）时，才需要重新获取证书。错误码本身不构成换证书的理由。",
        "en": "Only when the general checks show that the profile does not match the device or the app (wrong UDID, mismatched pair, revoked certificate). An error code by itself is never a reason to replace the certificate."
      },
      "verifiedIosVersions": [],
      "verifiedNote": {
        "zh": "尚未验证。",
        "en": "Not yet verified on a real device."
      }
    },
    "sources": [
      {
        "title": "Apple Developer: TN3125 Inside Code Signing: Provisioning Profiles",
        "url": "https://developer.apple.com/documentation/technotes/tn3125-inside-code-signing-provisioning-profiles"
      },
      {
        "title": "Apple Developer: Distributing your app to registered devices",
        "url": "https://developer.apple.com/documentation/xcode/distributing-your-app-to-registered-devices"
      }
    ],
    "relatedHelp": [
      "integrity-could-not-be-verified",
      "get-udid-iphone"
    ],
    "helpLinks": {
      "zh": [
        "https://ipafuse.com/zh/help/integrity-could-not-be-verified",
        "https://ipafuse.com/zh/help/get-udid-iphone"
      ],
      "en": [
        "https://ipafuse.com/en/help/integrity-could-not-be-verified",
        "https://ipafuse.com/en/help/get-udid-iphone"
      ]
    }
  },
  {
    "slug": "unable-to-verify-app",
    "group": "launch",
    "title": {
      "zh": "iPhone 提示「无法验证 App」怎么办？",
      "en": "Fix \"Unable to Verify App\" on iPhone"
    },
    "symptom": {
      "zh": "应用装上后第一次打开弹出「无法验证 App」，提示需要联网核实。",
      "en": "The app installs, but the first launch pops up \"Unable to Verify App\" and asks for an internet connection."
    },
    "keywords": [
      "unable to verify app",
      "无法验证app",
      "无法验证",
      "需要联网核实",
      "an internet connection is required to verify",
      "verify app"
    ],
    "detail": {
      "symptom": {
        "zh": "应用已装上，第一次打开时弹出「无法验证 App」（英文 \"Unable to Verify App\"），常见副文案为「需要联网核实」（\"An internet connection is required to verify…\"）。变体：提示到「设置 > 通用 > VPN 与设备管理」里手动信任开发者（多见于企业证书场景；个人自签证书一般不走这一步——是否出现因签名类型而异，未实测）。",
        "en": "The app is installed, but the first launch pops up \"Unable to Verify App\", commonly with the subtext \"An internet connection is required to verify…\". Variant: the message tells you to trust the developer under Settings > General > VPN & Device Management (mostly seen with enterprise certificates; personal certificates registered to your UDID normally skip this step — whether it appears depends on the signing type, not verified)."
      },
      "causes": {
        "zh": [
          "签名证书已被 Apple 撤销（掉签）：iOS 停止信任这张证书签的所有应用，通常表现为同证书的应用差不多同时打不开。",
          "设备联网验证失败：验证请求被网络、代理或 DNS 拦截（可能性未知——未实测）。",
          "描述文件与设备不匹配导致系统拒绝验证（不确定——未实测）。"
        ],
        "en": [
          "The signing certificate has been revoked by Apple: iOS stopped trusting every app signed with it, which usually shows up as all apps from that certificate failing around the same time.",
          "The device's online verification failed: the verification request was blocked by the network, a proxy or DNS (likelihood unknown — not verified).",
          "The profile does not match the device, so the system refuses to verify (uncertain — not verified)."
        ]
      },
      "diagnosis": {
        "zh": [
          "确认设备能正常上网后重试一次。",
          "看同一张证书签名的其他应用是否同时打不开：同时失效基本可以判断是掉签，而不是单个应用的问题。",
          "用完整 UDID 查询订单：订单页会显示证书状态（站点帮助口径）。掉签是提前、无预告失效；到期是计划日失效。"
        ],
        "en": [
          "Make sure the device can reach the internet, then retry once.",
          "Check whether other apps signed with the same certificate fail at the same time. If they all fail together, it is almost certainly a revocation rather than a single-app problem.",
          "Look up the order with the full UDID: the order page shows the certificate status (site policy). A revocation happens early and without notice; expiry happens on the planned end date."
        ]
      },
      "freeFix": {
        "zh": [
          "换一个网络（或关闭代理/VPN）后重开应用，让 iOS 完成联网校验（未实测）。",
          "用免费 Apple 账户的自签路径重新签名安装原始 IPA。"
        ],
        "en": [
          "Switch to another network (or turn off the proxy/VPN) and reopen the app so iOS can finish its online check (not verified).",
          "Re-sign the original IPA through the free Apple account path and install it again."
        ]
      },
      "newCertificate": {
        "zh": "订单显示证书「已掉签」，或重签后仍然提示无法验证时：证书无法恢复，需要新证书（保修期内免费补发——站点帮助口径）并重签全部应用。",
        "en": "When the order shows the certificate as revoked, or re-signing still ends in \"Unable to Verify App\": a revoked certificate cannot be restored, so you need a new certificate (free replacement within the plan's warranty — site policy) and must re-sign every app."
      },
      "verifiedIosVersions": [],
      "verifiedNote": {
        "zh": "尚未验证。",
        "en": "Not yet verified on a real device."
      }
    },
    "sources": [
      {
        "title": "Apple Support: Install custom enterprise apps on iOS",
        "url": "https://support.apple.com/en-us/118254"
      },
      {
        "title": "Apple Developer: Certificates",
        "url": "https://developer.apple.com/support/certificates/"
      }
    ],
    "relatedHelp": [
      "unable-to-verify-app",
      "ios-certificate-revoked",
      "untrusted-enterprise-developer"
    ],
    "helpLinks": {
      "zh": [
        "https://ipafuse.com/zh/help/unable-to-verify-app",
        "https://ipafuse.com/zh/help/ios-certificate-revoked",
        "https://ipafuse.com/zh/help/untrusted-enterprise-developer"
      ],
      "en": [
        "https://ipafuse.com/en/help/unable-to-verify-app",
        "https://ipafuse.com/en/help/ios-certificate-revoked",
        "https://ipafuse.com/en/help/untrusted-enterprise-developer"
      ]
    }
  },
  {
    "slug": "untrusted-enterprise-developer",
    "group": "launch",
    "title": {
      "zh": "iPhone 提示「未受信任的企业级开发者」是什么意思？",
      "en": "What \"Untrusted Enterprise Developer\" Means on iPhone"
    },
    "symptom": {
      "zh": "第一次打开应用时弹出「未受信任的企业级开发者」（Untrusted Enterprise Developer），要求先信任开发者。",
      "en": "The first launch pops up \"Untrusted Enterprise Developer\" and asks you to trust the developer in Settings first."
    },
    "keywords": [
      "untrusted enterprise developer",
      "untrusted developer",
      "未受信任的企业级开发者",
      "未受信任的开发者",
      "trust developer",
      "企业级app",
      "vpn与设备管理"
    ],
    "detail": {
      "symptom": {
        "zh": "第一次打开应用时弹出「未受信任的企业级开发者」（\"Untrusted Enterprise Developer\"），提示需要先到「设置 > 通用 > VPN 与设备管理」里信任这个开发者。这是企业证书特有的一次性权限确认，不是故障提示；注册了你设备 UDID 的个人签（单设备证书）不会出现这个提示。",
        "en": "The first launch pops up \"Untrusted Enterprise Developer\", telling you to trust the developer first under Settings > General > VPN & Device Management. This is a one-time permission check that only applies to enterprise certificates — it is not a fault message. Personal certificates registered to your device's UDID never show this message."
      },
      "causes": {
        "zh": [
          "应用用企业证书签名，而这台 iPhone 还没有信任过这个开发者——这就是提示的直接原因，属于正常流程。",
          "信任之后仍打不开的，问题通常转向证书状态（掉签）或描述文件内容（UDID、有效期），不再是信任问题。"
        ],
        "en": [
          "The app is signed with an enterprise certificate and this iPhone has not trusted that developer yet — that is the direct cause and a normal part of the flow.",
          "If the app still will not open after trusting, the cause moves on to the certificate status (revocation) or the profile contents (UDID, validity), no longer to trust."
        ]
      },
      "diagnosis": {
        "zh": [
          "个人签（UDID 单设备证书）不会出现这个提示；看到它基本说明装的是企业签应用。",
          "信任开发者后能打开 → 只是权限确认，到此为止。",
          "信任后改为「无法验证 App」或直接闪退 → 按证书问题排查（掉签优先）。"
        ],
        "en": [
          "A personal (UDID-bound single-device) certificate never shows this message; seeing it almost always means the app is enterprise-signed.",
          "If the app opens after trusting the developer, it was just the permission check.",
          "If trusting turns the message into \"Unable to Verify App\" or the app crashes, treat it as a certificate problem (revocation first)."
        ]
      },
      "freeFix": {
        "zh": [
          "到「设置 > 通用 > VPN 与设备管理」，在「企业级 App」下点开发者名称，点「信任」（iOS 18 及以上为「允许并重新启动」）；信任时保持联网，离线信任会留下「尚未验证」状态。",
          "完整步骤、找不到开发者条目、信任了还是打不开等追问，本站帮助文章已讲透，直接看相关文章即可（本页不重复）。"
        ],
        "en": [
          "Open Settings > General > VPN & Device Management, tap the developer name under Enterprise App, then tap Trust (Allow & Restart on iOS 18 and later). Stay online while you trust — trusting offline leaves the entry marked Not Verified.",
          "The related help article already covers the full steps and the follow-up questions (missing developer entry, trust did not fix it), so this page does not repeat them."
        ]
      },
      "newCertificate": {
        "zh": "信任这一步解决不了掉签或 UDID 不匹配。只有在确认证书已掉签（保修期内免费补发——站点口径）或描述文件不包含这台设备时，才涉及重新获取证书。",
        "en": "Trusting cannot fix a revocation or a UDID mismatch. Only a confirmed revocation (free replacement within the plan's warranty — site policy) or a profile that does not include this device calls for a new certificate."
      },
      "verifiedIosVersions": [],
      "verifiedNote": {
        "zh": "尚未验证。",
        "en": "Not yet verified on a real device."
      }
    },
    "sources": [
      {
        "title": "Apple Support: Install custom enterprise apps on iOS",
        "url": "https://support.apple.com/en-us/118254"
      }
    ],
    "relatedHelp": [
      "untrusted-enterprise-developer",
      "unable-to-verify-app",
      "enable-developer-mode-iphone"
    ],
    "helpLinks": {
      "zh": [
        "https://ipafuse.com/zh/help/untrusted-enterprise-developer",
        "https://ipafuse.com/zh/help/unable-to-verify-app",
        "https://ipafuse.com/zh/help/enable-developer-mode-iphone"
      ],
      "en": [
        "https://ipafuse.com/en/help/untrusted-enterprise-developer",
        "https://ipafuse.com/en/help/unable-to-verify-app",
        "https://ipafuse.com/en/help/enable-developer-mode-iphone"
      ]
    }
  },
  {
    "slug": "developer-mode-required",
    "group": "launch",
    "title": {
      "zh": "iPhone 提示需要「开发者模式」才能打开应用怎么办？",
      "en": "iPhone Asks for Developer Mode Before Opening a Signed App"
    },
    "symptom": {
      "zh": "iOS 16 及以上第一次打开侧载应用时提示需要开启「开发者模式」（Developer Mode）。",
      "en": "On iOS 16 and later, the first launch of a sideloaded app asks you to turn on Developer Mode."
    },
    "keywords": [
      "developer mode",
      "开发者模式",
      "developer mode required",
      "需要开发者模式",
      "privacy and security developer mode"
    ],
    "detail": {
      "symptom": {
        "zh": "在 iOS 16 及以上的 iPhone 上第一次打开侧载应用时，系统提示需要开启「开发者模式」（Developer Mode）才能使用；「设置」里可能一开始找不到这个开关。注册了 UDID 的个人签应用在 iOS 16+ 上通常就会走到这一步（是否出现、出现在哪个安装方式上未实测全覆盖）。",
        "en": "On iOS 16 and later, the first launch of a sideloaded app says it needs Developer Mode before it can run; the Settings switch may not be visible at first. Apps signed with a personal UDID-registered certificate on iOS 16+ normally land on this step (whether it appears, and under which install method, is not fully verified on-device)."
      },
      "causes": {
        "zh": [
          "iOS 16 起对侧载/开发类应用默认关闭，需要手动打开开发者模式（Apple 官方文档口径）。",
          "「设置」里没有这个开关，通常是因为还没装过需要它的应用，或设备没连过 Xcode（站点帮助文章口径）。"
        ],
        "en": [
          "Since iOS 16, sideloaded/development apps are disabled by default and Developer Mode must be turned on manually (Apple's official documentation).",
          "The switch is missing from Settings, usually because no app that needs it has been installed yet, or the device has never been connected to Xcode (site help article)."
        ]
      },
      "diagnosis": {
        "zh": [
          "提示里明确写着 Developer Mode → 就是这一步：打开并重启即可。",
          "打开开发者模式后仍提示「无法验证 App」或打不开 → 问题不在开发者模式，按证书状态继续排查（站点帮助文章口径）。"
        ],
        "en": [
          "If the message explicitly says Developer Mode, this is the step: turn it on and restart.",
          "If the app still shows \"Unable to Verify App\" or will not open after Developer Mode is on, the cause is elsewhere — continue with the certificate status (site help article)."
        ]
      },
      "freeFix": {
        "zh": [
          "到「设置 > 隐私与安全性 > 开发者模式」打开开关，按提示重启 iPhone（完整步骤、找不到开关的补救见相关帮助文章，本页不重复）。"
        ],
        "en": [
          "Open Settings > Privacy & Security > Developer Mode, turn it on and restart the iPhone as prompted (the full steps and what to do when the switch is missing are covered by the related help article; this page does not repeat them)."
        ]
      },
      "newCertificate": {
        "zh": "开发者模式只是设备开关，与证书无关——任何情况下都不需要为此换证书。",
        "en": "Developer Mode is a device switch, not a certificate matter — no situation here calls for replacing the certificate."
      },
      "verifiedIosVersions": [],
      "verifiedNote": {
        "zh": "尚未验证。",
        "en": "Not yet verified on a real device."
      }
    },
    "sources": [
      {
        "title": "Apple Developer: Enabling Developer Mode on a device",
        "url": "https://developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device"
      }
    ],
    "relatedHelp": [
      "enable-developer-mode-iphone",
      "untrusted-enterprise-developer",
      "unable-to-verify-app"
    ],
    "helpLinks": {
      "zh": [
        "https://ipafuse.com/zh/help/enable-developer-mode-iphone",
        "https://ipafuse.com/zh/help/untrusted-enterprise-developer",
        "https://ipafuse.com/zh/help/unable-to-verify-app"
      ],
      "en": [
        "https://ipafuse.com/en/help/enable-developer-mode-iphone",
        "https://ipafuse.com/en/help/untrusted-enterprise-developer",
        "https://ipafuse.com/en/help/unable-to-verify-app"
      ]
    }
  },
  {
    "slug": "certificate-expired",
    "group": "in-use",
    "title": {
      "zh": "iOS 签名证书过期后应用打不开怎么办？",
      "en": "What happens when an iOS signing certificate expires"
    },
    "symptom": {
      "zh": "证书或描述文件过了截止日期后，签名的应用打不开，或提示「无法验证 App」。",
      "en": "After the certificate or profile passes its end date, apps signed with it stop opening or show \"Unable to Verify App\"."
    },
    "keywords": [
      "certificate expired",
      "证书过期",
      "证书到期",
      "过期",
      "profile expired",
      "描述文件已过期",
      "7天",
      "签名过期"
    ],
    "detail": {
      "symptom": {
        "zh": "证书/描述文件过了截止日期后，用它签名的应用打不开，或提示「无法验证 App」；签名工具里证书信息显示有效期已过。IPAFuse 在线签名页会提示「描述文件已过期，请更换有效的描述文件后再签名。」（站点词典 PROFILE_EXPIRED 文案，2026-12-14 取自 src/i18n/dictionaries/zh.ts）。",
        "en": "After the certificate or profile passes its end date, apps signed with it stop opening, or show \"Unable to Verify App\"; the signing tool shows the certificate as expired. IPAFuse's online signing page says \"描述文件已过期，请更换有效的描述文件后再签名。\" (the profile has expired; replace it with a valid one) — site dictionary PROFILE_EXPIRED, taken from src/i18n/dictionaries/zh.ts on 2026-12-14."
      },
      "causes": {
        "zh": [
          "证书到达计划的截止日期，正常过期（与掉签不同：掉签是提前、无预告失效）。",
          "描述文件单独过期——描述文件与证书的有效期是两个独立的日期（TN3125）。",
          "误判：其实不是过期，而是掉签或网络问题（不确定——需查订单确认）。"
        ],
        "en": [
          "The certificate reached its planned end date — a normal expiry (unlike a revocation, which ends validity early and without notice).",
          "The profile expired on its own: the profile and the certificate have two independent validity dates (TN3125).",
          "A misjudgement: it is not an expiry but a revocation or a network problem (uncertain — confirm via the order)."
        ]
      },
      "diagnosis": {
        "zh": [
          "用完整 UDID 查询订单：订单页显示证书状态与日期（站点帮助口径）。",
          "在签名工具里分别查看证书有效期和描述文件有效期，确认哪一个先到期。",
          "到期日之前一直正常、截止日后失效 → 过期；日期未到就失效 → 掉签。"
        ],
        "en": [
          "Look up the order with the full UDID: the order page shows the certificate status and dates (site policy).",
          "In the signing tool, check the certificate expiry and the profile expiry separately to see which one ends first.",
          "Apps worked fine until the end date and stopped after it → expiry. They stopped before the date → revocation."
        ]
      },
      "freeFix": {
        "zh": [
          "切换到免费 Apple 账户的自签路径继续使用：免费签名通常每 7 天要续签，免费账户的描述文件 7 天过期、每台设备最多 3 个应用（Apple Compare Memberships 页口径）。",
          "AltStore / SideStore 可在后台自动续签（未实测）。"
        ],
        "en": [
          "Switch to the free Apple account signing path to keep using the apps: free signing usually needs a re-sign every 7 days, and a free account's profile expires after 7 days with at most 3 apps per device (Apple's Compare Memberships page).",
          "AltStore / SideStore can re-sign automatically in the background (not verified)."
        ]
      },
      "newCertificate": {
        "zh": "想继续长期使用时需要一张新证书。过期属于正常结束，不在掉签保修范围内（站点帮助文章口径）；购买新证书后再重签应用。",
        "en": "To keep using the apps long-term you need a new certificate. Expiry is a normal end and is not covered by the revoke warranty (site help article); buy a new certificate, then re-sign your apps."
      },
      "verifiedIosVersions": [],
      "verifiedNote": {
        "zh": "尚未验证。",
        "en": "Not yet verified on a real device."
      }
    },
    "sources": [
      {
        "title": "Apple Developer: TN3125 Inside Code Signing: Provisioning Profiles",
        "url": "https://developer.apple.com/documentation/technotes/tn3125-inside-code-signing-provisioning-profiles"
      },
      {
        "title": "Apple Developer: Compare Memberships",
        "url": "https://developer.apple.com/support/compare-memberships/"
      }
    ],
    "relatedHelp": [
      "how-long-ios-certificate-lasts",
      "ios-certificate-revoked"
    ],
    "helpLinks": {
      "zh": [
        "https://ipafuse.com/zh/help/how-long-ios-certificate-lasts",
        "https://ipafuse.com/zh/help/ios-certificate-revoked"
      ],
      "en": [
        "https://ipafuse.com/en/help/how-long-ios-certificate-lasts",
        "https://ipafuse.com/en/help/ios-certificate-revoked"
      ]
    }
  },
  {
    "slug": "app-no-longer-available",
    "group": "in-use",
    "title": {
      "zh": "iPhone 提示「此 App 不再可用」是什么原因？",
      "en": "Why iPhone Says \"This App Is No Longer Available\""
    },
    "symptom": {
      "zh": "点开应用时弹出「此 App 不再可用」（This app is no longer available），图标与数据还在但应用被拦住。",
      "en": "Tapping the app pops up \"This app is no longer available\"; the icon and data remain but iOS refuses to launch it."
    },
    "keywords": [
      "this app is no longer available",
      "app no longer available",
      "此app不再可用",
      "不再可用",
      "no longer available"
    ],
    "detail": {
      "symptom": {
        "zh": "点开一个侧载应用时，iOS 弹出「此 App 不再可用」（\"This app is no longer available\"）。应用图标还在主屏幕上，数据通常也还在，但 iOS 拒绝启动它。提示本身不写原因。",
        "en": "Tapping a sideloaded app pops up \"This app is no longer available\". The icon is still on the Home Screen and the data is usually still there, but iOS refuses to launch the app. The message itself does not say why."
      },
      "causes": {
        "zh": [
          "证书被 Apple 撤销（掉签）：同一张证书签的应用几乎同时出现这个提示。",
          "证书或描述文件到了预定的到期日。",
          "只有一个应用失效、同证书其他应用正常 → 更可能是这个应用的签名或安装损坏，而不是证书问题（站点帮助文章口径）。"
        ],
        "en": [
          "The certificate has been revoked by Apple: every app signed with it shows this message at about the same time.",
          "The certificate or profile reached its planned end date.",
          "Only one app fails while others from the same certificate still open → that app's signature or install is damaged, not the certificate (site help article)."
        ]
      },
      "diagnosis": {
        "zh": [
          "打开另外两三个同证书签的应用：都失效 → 证书问题；只有一个失效 → 用原始 IPA 重签该应用。",
          "查询订单看证书是否标记已掉签；再在签名工具里看证书/描述文件的到期日，区分掉签与到期。"
        ],
        "en": [
          "Open two or three other apps signed with the same certificate: if they all fail, it is the certificate; if only one fails, re-sign that app from its original IPA.",
          "Look up the order to see whether the certificate is marked revoked, and check the certificate/profile expiry dates in the signing tool to tell a revocation from an expiry."
        ]
      },
      "freeFix": {
        "zh": [
          "掉签在保修期内可免费补发新证书（站点口径）；到期后可先用免费 Apple 账户自签过渡（每 7 天续签、每台设备最多 3 个应用——Apple Compare Memberships 口径）。",
          "重签时保持相同 Bundle ID 并覆盖安装，应用数据通常会保留；先删除应用再装会清空数据。"
        ],
        "en": [
          "A revocation within the warranty period gets a free replacement certificate (site policy). After an expiry, the free Apple account signing path can bridge the gap (re-sign every 7 days, at most 3 apps per device — Apple's Compare Memberships page).",
          "When re-signing, keep the same bundle ID and install over the existing app: the data normally stays. Deleting the app first wipes its data."
        ]
      },
      "newCertificate": {
        "zh": "掉签和到期都需要新证书才能长期继续使用；单个应用损坏只需重签，不必换证书。",
        "en": "Both a revocation and an expiry need a new certificate for continued long-term use. A single damaged app only needs re-signing, not a new certificate."
      },
      "verifiedIosVersions": [],
      "verifiedNote": {
        "zh": "尚未验证。",
        "en": "Not yet verified on a real device."
      }
    },
    "sources": [
      {
        "title": "Apple Developer: Certificates",
        "url": "https://developer.apple.com/support/certificates/"
      },
      {
        "title": "Apple Developer: TN3125 Inside Code Signing: Provisioning Profiles",
        "url": "https://developer.apple.com/documentation/technotes/tn3125-inside-code-signing-provisioning-profiles"
      }
    ],
    "relatedHelp": [
      "app-no-longer-available",
      "ios-certificate-revoked",
      "unable-to-verify-app"
    ],
    "helpLinks": {
      "zh": [
        "https://ipafuse.com/zh/help/app-no-longer-available",
        "https://ipafuse.com/zh/help/ios-certificate-revoked",
        "https://ipafuse.com/zh/help/unable-to-verify-app"
      ],
      "en": [
        "https://ipafuse.com/en/help/app-no-longer-available",
        "https://ipafuse.com/en/help/ios-certificate-revoked",
        "https://ipafuse.com/en/help/unable-to-verify-app"
      ]
    }
  },
  {
    "slug": "invalid-provisioning-profile",
    "group": "profile",
    "title": {
      "zh": "签名工具提示描述文件无效或不匹配怎么办？",
      "en": "Fix an invalid or mismatched provisioning profile"
    },
    "symptom": {
      "zh": "签名工具报「描述文件无效」「描述文件已过期」或「证书与描述文件不匹配」。",
      "en": "The signing tool reports an invalid profile, an expired profile, or a certificate/profile mismatch."
    },
    "keywords": [
      "invalid provisioning profile",
      "描述文件无效",
      "描述文件已过期",
      "证书与描述文件不匹配",
      "provisioning profile mismatch",
      "mobileprovision"
    ],
    "detail": {
      "symptom": {
        "zh": "签名工具报「描述文件无效」「描述文件已过期」或「证书与描述文件不匹配」。IPAFuse 在线签名页的两条对应文案（站点词典原文，2026-12-14 取自 src/i18n/dictionaries/zh.ts）：INVALID_CERTIFICATE「请检查 P12 证书和描述文件是否有效且互相匹配。」；PROFILE_EXPIRED「描述文件已过期，请更换有效的描述文件后再签名。」",
        "en": "The signing tool reports an invalid profile, an expired profile, or a certificate/profile mismatch. The matching messages on IPAFuse's online signing page (site dictionary, taken from src/i18n/dictionaries/zh.ts on 2026-12-14): INVALID_CERTIFICATE \"请检查 P12 证书和描述文件是否有效且互相匹配。\" (check that the P12 and the profile are valid and match each other); PROFILE_EXPIRED \"描述文件已过期，请更换有效的描述文件后再签名。\" (the profile has expired; replace it with a valid one)."
      },
      "causes": {
        "zh": [
          "P12 与描述文件不是同一次交付的文件（补发之后混用了新旧文件）。",
          "描述文件已过期（描述文件与证书有效期独立，TN3125）。",
          "下载或解压时文件损坏（文件大小为 0 或明显偏小）。",
          "在证书 ZIP 里选错了文件（比如把整个 ZIP 当成一个文件选择）。",
          "描述文件绑定的 App ID 与要签的应用不符（不确定——取决于描述文件类型，未实测）。"
        ],
        "en": [
          "The P12 and the profile are not from the same delivery (old and new files mixed after a replacement).",
          "The profile has expired: the profile and the certificate have independent validity dates (TN3125).",
          "The file was damaged during download or extraction (size 0 or clearly too small).",
          "The wrong file was picked in the certificate ZIP (for example, the whole ZIP selected as one file).",
          "The App ID the profile is bound to does not fit the app being signed (uncertain — depends on the profile type, not verified)."
        ]
      },
      "diagnosis": {
        "zh": [
          "确认两个文件来自同一个、最新的 ZIP 交付。",
          "在签名工具里查看描述文件的 App ID、允许的设备与有效期（站点帮助文章列出的核对项）。",
          "重新下载原始 ZIP 再导入一次，排除下载损坏。"
        ],
        "en": [
          "Confirm both files come from the same, most recent ZIP delivery.",
          "In the signing tool, review the profile's App ID, allowed devices and expiry (the checklist from the site help article).",
          "Download the original ZIP again and import once more, to rule out a damaged download."
        ]
      },
      "freeFix": {
        "zh": [
          "重新下载并成对导入最新交付的 certificate.p12 + profile.mobileprovision（站点帮助口径）。",
          "先删除签名工具里的旧证书，避免新旧混用。",
          "免费 Apple 账户自签路径不涉及付费描述文件，可先用它排除工具侧问题。"
        ],
        "en": [
          "Download again and import the latest delivery's certificate.p12 + profile.mobileprovision as a pair (site policy).",
          "Remove old certificates from the signing tool first, so old and new cannot mix.",
          "The free Apple account signing path involves no paid profile, so it can isolate tool-side problems."
        ]
      },
      "newCertificate": {
        "zh": "描述文件已过期而证书未过期时，能否单独补发描述文件，站点未说明（未知）；请联系客服确认后再决定补发方式。",
        "en": "When the profile has expired but the certificate has not, the site does not state whether the profile alone can be reissued (unknown). Ask support before deciding how to replace it."
      },
      "verifiedIosVersions": [],
      "verifiedNote": {
        "zh": "尚未验证。",
        "en": "Not yet verified on a real device."
      }
    },
    "sources": [
      {
        "title": "Apple Developer: TN3125 Inside Code Signing: Provisioning Profiles",
        "url": "https://developer.apple.com/documentation/technotes/tn3125-inside-code-signing-provisioning-profiles"
      },
      {
        "title": "Apple (Xcode Help): Exporting signing certificates",
        "url": "https://help.apple.com/xcode/mac/current/en.lproj/dev154b28f09.html"
      }
    ],
    "relatedHelp": [
      "p12-mobileprovision-explained",
      "import-certificate-feather"
    ],
    "helpLinks": {
      "zh": [
        "https://ipafuse.com/zh/help/p12-mobileprovision-explained",
        "https://ipafuse.com/zh/help/import-certificate-feather"
      ],
      "en": [
        "https://ipafuse.com/en/help/p12-mobileprovision-explained",
        "https://ipafuse.com/en/help/import-certificate-feather"
      ]
    }
  },
  {
    "slug": "invalid-certificate-password",
    "group": "profile",
    "title": {
      "zh": "iPhone 提示 P12 证书密码不正确怎么办？",
      "en": "Fix \"the password for the certificate is incorrect\""
    },
    "symptom": {
      "zh": "导入 .p12 时弹出「证书'Identity Certificate'的密码不正确」，重复输入同一密码仍报错。",
      "en": "Importing the .p12 pops up \"The password for the certificate 'Identity Certificate' is incorrect\", and the same password keeps failing."
    },
    "keywords": [
      "password for the certificate is incorrect",
      "证书密码不正确",
      "p12密码",
      "p12 密码不正确",
      "bad password",
      "identity certificate"
    ],
    "detail": {
      "symptom": {
        "zh": "在「文件」或 Safari 里轻点 .p12 导入时，弹出「证书'Identity Certificate'的密码不正确。」（\"The password for the certificate 'Identity Certificate' is incorrect. Required by the 'Identity Certificate' profile.\"），重复输入同一个密码仍然报错。IPAFuse 在线签名页对应文案：「P12 密码不正确，请检查后重试。」（站点词典 INVALID_PASSWORD 原文，2026-12-14 取自 src/i18n/dictionaries/zh.ts）",
        "en": "Tapping the .p12 in Files or Safari pops up \"The password for the certificate 'Identity Certificate' is incorrect. Required by the 'Identity Certificate' profile.\", and entering the same password keeps failing. The matching message on IPAFuse's online signing page: \"P12 密码不正确，请检查后重试。\" (the P12 password is incorrect; check and retry) — site dictionary INVALID_PASSWORD, taken from src/i18n/dictionaries/zh.ts on 2026-12-14."
      },
      "causes": {
        "zh": [
          "P12 用了 iOS 不认的较新加密格式（AES-256）：密码其实没错，iOS 把格式问题报成密码错误（本站既有文章结论，来自 2026-12-08 真实工单）。",
          "复制密码时带上了空格或换行。",
          "用了旧一次交付的密码（收到过补发证书）。",
          "文件在下载或解压时损坏（文件大小为 0 或明显偏小）。",
          "密码真的错了（可能性最低，但最后排查）。"
        ],
        "en": [
          "The P12 uses a newer encryption format iOS cannot read (AES-256): the password is actually correct, but iOS reports the format problem as a wrong password (conclusion from this site's existing article, based on a real support ticket from 2026-12-08).",
          "The copied password picked up a space or a line break.",
          "The password from an older delivery was used (a replacement certificate was received).",
          "The file was damaged during download or extraction (size 0 or clearly too small).",
          "The password really is wrong (least likely, but check it last)."
        ]
      },
      "diagnosis": {
        "zh": [
          "先找一个能读所有 P12 格式的地方验证密码：打开 IPAFuse 在线签名页，拖入证书 ZIP（或分别选 .p12/.mobileprovision）并填密码，随便配一个 IPA 点签名——能开始签名说明密码没错，问题在格式；页面仍报密码错误，则从订单重新下载最新 ZIP 再试（本站既有文章步骤）。"
        ],
        "en": [
          "First verify the password somewhere that reads every P12 format: open IPAFuse's online signing page, drop in the certificate ZIP (or pick the .p12/.mobileprovision separately), enter the password, pick any IPA and start signing. If signing starts, the password is fine and the format is the problem; if the page still reports a wrong password, download the latest ZIP from the order and try again (steps from this site's existing article)."
        ]
      },
      "freeFix": {
        "zh": [
          "用 OpenSSL 把 P12 转成 iOS 兼容的旧格式（3DES + SHA-1）再导入，密码不变；命令与注意事项见本站既有文章（下链）。",
          "不导入证书，直接用在线签名页签名（服务器能读 AES-256 格式），密码同样不变。"
        ],
        "en": [
          "Use OpenSSL to convert the P12 to the older iOS-compatible format (3DES + SHA-1), then import; the password stays the same, and the commands and cautions are in this site's existing article (linked below).",
          "Skip importing: sign directly on the online signing page (the server reads the AES-256 format); the password stays the same there too."
        ]
      },
      "newCertificate": {
        "zh": "一般不需要——这不是证书本身的问题。只有重新下载后文件仍然损坏、或密码.txt 确认丢失时才联系客服。",
        "en": "Usually never — the certificate itself is fine. Contact support only if the file stays damaged after re-downloading, or the password.txt is confirmed lost."
      },
      "verifiedIosVersions": [],
      "verifiedNote": {
        "zh": "尚未验证。",
        "en": "Not yet verified on a real device."
      }
    },
    "sources": [
      {
        "title": "OpenSSL: pkcs12 command reference",
        "url": "https://docs.openssl.org/3.0/man1/openssl-pkcs12/"
      },
      {
        "title": "Apple (Xcode Help): Exporting signing certificates",
        "url": "https://help.apple.com/xcode/mac/current/en.lproj/dev154b28f09.html"
      }
    ],
    "relatedHelp": [
      "p12-password-incorrect",
      "import-certificate-esign"
    ],
    "helpLinks": {
      "zh": [
        "https://ipafuse.com/zh/help/p12-password-incorrect",
        "https://ipafuse.com/zh/help/import-certificate-esign"
      ],
      "en": [
        "https://ipafuse.com/en/help/p12-password-incorrect",
        "https://ipafuse.com/en/help/import-certificate-esign"
      ]
    }
  },
  {
    "slug": "entitlements-mismatch",
    "group": "profile",
    "title": {
      "zh": "应用需要的权限（entitlements）与描述文件不匹配怎么办？",
      "en": "Fix entitlements / capability mismatch between app and profile"
    },
    "symptom": {
      "zh": "签名或安装失败，提示权限/能力（capability、entitlements）不匹配；带扩展的应用装不上或扩展不可用。",
      "en": "Signing or installing fails with an entitlements/capability mismatch; apps with extensions fail to install or their extensions do not work."
    },
    "keywords": [
      "entitlements",
      "capability",
      "权限不匹配",
      "能力不匹配",
      "无法为扩展签名",
      "删除插件和扩展",
      "entitlements mismatch",
      "extension"
    ],
    "detail": {
      "symptom": {
        "zh": "签名或安装失败，提示权限/能力（capability、entitlements）不匹配；带扩展的应用（小组件、Watch、通知扩展等）装不上，或装上后扩展功能不可用。IPAFuse 在线签名页的两条对应文案（站点词典原文，2026-12-14 取自 src/i18n/dictionaries/zh.ts）：EXTENSIONS_NEED_REMOVAL「这个应用带有扩展，描述文件无法为扩展签名。请勾选『删除插件和扩展』后重新选择 IPA 签名。」；主应用与扩展分离时「应用扩展需要匹配的描述文件和授权；本单主应用描述文件无法代替扩展授权。」",
        "en": "Signing or installing fails with an entitlements/capability mismatch; apps with extensions (widgets, Watch apps, notification extensions and similar) fail to install, or install with the extensions not working. The matching messages on IPAFuse's online signing page (site dictionary, taken from src/i18n/dictionaries/zh.ts on 2026-12-14): EXTENSIONS_NEED_REMOVAL \"这个应用带有扩展，描述文件无法为扩展签名。请勾选『删除插件和扩展』后重新选择 IPA 签名。\" (this app has extensions the profile cannot sign; tick \"remove plugins and extensions\" and pick the IPA again); and, when the main app and extension are separated: \"应用扩展需要匹配的描述文件和授权；本单主应用描述文件无法代替扩展授权。\" (app extensions need a matching profile and entitlements; this order's main-app profile cannot stand in for the extension's)."
      },
      "causes": {
        "zh": [
          "应用（或其扩展）申请了描述文件没有的能力——签名能过、安装时被 iOS 拒绝。",
          "免费个人签名不支持部分权限，具体支持范围以 Apple 当前政策为准（未实测）。",
          "主应用的描述文件不能替代扩展自己的描述文件（站点词典口径）。"
        ],
        "en": [
          "The app (or one of its extensions) requests a capability the profile does not grant — signing can pass, but iOS refuses at install time.",
          "Free personal signing does not support some capabilities; the exact coverage follows Apple's current policy (not verified).",
          "The main app's profile cannot stand in for the extension's own profile (site dictionary)."
        ]
      },
      "diagnosis": {
        "zh": [
          "看这个 IPA 是否带扩展或申请特殊权限（HealthKit、JIT 等）。",
          "反向验证：勾选「删除扩展」后如果能装上主应用，说明卡点在扩展权限上。"
        ],
        "en": [
          "Check whether the IPA ships extensions or requests special capabilities (HealthKit, JIT and similar).",
          "Reverse check: if the main app installs after ticking \"remove extensions\", the blocker was the extension's entitlements."
        ]
      },
      "freeFix": {
        "zh": [
          "用免费自签工具重签；安装时移除扩展——主应用可用，小组件之类的扩展功能失效（站点在线签名口径）。",
          "换一个官方发布的、不带扩展的版本（如项目有提供）。"
        ],
        "en": [
          "Re-sign with a free signing tool and remove the extensions at install time: the main app works while widget-style extension features stop (site online-signing behavior).",
          "Switch to an official, extension-free build of the app if the project provides one."
        ]
      },
      "newCertificate": {
        "zh": "应用必需某个特殊权限而当前描述文件不支持时，需要描述文件覆盖该权限的证书。就 IPAFuse 而言：JIT 权限不支持；HealthKit 等其他特殊权限是否可用未知——购买前先向客服确认，不要默认可用。",
        "en": "When the app genuinely requires a special capability the current profile does not cover, you need a certificate whose profile includes it. For IPAFuse specifically: JIT is not supported; whether other special capabilities such as HealthKit are available is unknown — confirm with support before buying rather than assuming."
      },
      "verifiedIosVersions": [],
      "verifiedNote": {
        "zh": "尚未验证。",
        "en": "Not yet verified on a real device."
      }
    },
    "sources": [
      {
        "title": "Apple Developer: TN3125 Inside Code Signing: Provisioning Profiles",
        "url": "https://developer.apple.com/documentation/technotes/tn3125-inside-code-signing-provisioning-profiles"
      },
      {
        "title": "Apple Developer: Entitlements",
        "url": "https://developer.apple.com/documentation/bundleresources/entitlements"
      }
    ],
    "relatedHelp": [
      "p12-mobileprovision-explained",
      "sideloaded-app-crashes-on-launch"
    ],
    "helpLinks": {
      "zh": [
        "https://ipafuse.com/zh/help/p12-mobileprovision-explained",
        "https://ipafuse.com/zh/help/sideloaded-app-crashes-on-launch"
      ],
      "en": [
        "https://ipafuse.com/en/help/p12-mobileprovision-explained",
        "https://ipafuse.com/en/help/sideloaded-app-crashes-on-launch"
      ]
    }
  },
  {
    "slug": "bundle-identifier-mismatch",
    "group": "profile",
    "title": {
      "zh": "Bundle ID 与描述文件不匹配怎么办？",
      "en": "Fix a Bundle ID that does not match the provisioning profile"
    },
    "symptom": {
      "zh": "签名阶段失败，提示「Bundle ID 与描述文件不匹配」；改过 ID 的应用有时在安装阶段报「无法验证其完整性」。",
      "en": "Signing fails with \"Bundle ID does not match the provisioning profile\"; a changed ID can also surface at install time as an integrity error."
    },
    "keywords": [
      "bundle id",
      "bundle identifier",
      "bundle id 不匹配",
      "bundle id 与描述文件不匹配",
      "app id",
      "改bundle id"
    ],
    "detail": {
      "symptom": {
        "zh": "签名阶段失败，提示「Bundle ID 与描述文件不匹配」。IPAFuse 在线签名页对应文案（站点词典原文，2026-12-14 取自 src/i18n/dictionaries/zh.ts）：BUNDLE_ID_MISMATCH「Bundle ID 与描述文件不匹配，请恢复原值或更换匹配的描述文件。」；按描述文件自动调整时「已按描述文件改好 Bundle ID。安装后会作为新应用出现，不会覆盖原来的应用。」（bundleAdjusted）。改过 Bundle ID 的应用有时能通过签名，但在安装阶段表现为「无法验证其完整性」（不确定——取决于描述文件类型，未实测）。",
        "en": "Signing fails with \"the bundle ID does not match the provisioning profile\". The matching messages on IPAFuse's online signing page (site dictionary, taken from src/i18n/dictionaries/zh.ts on 2026-12-14): BUNDLE_ID_MISMATCH \"Bundle ID 与描述文件不匹配，请恢复原值或更换匹配的描述文件。\" (the bundle ID does not match the profile; restore the original value or switch to a matching profile); and, when the page adjusts it automatically (bundleAdjusted): \"已按描述文件改好 Bundle ID。安装后会作为新应用出现，不会覆盖原来的应用。\" (the bundle ID was adjusted to fit the profile; the app will install as a new app and will not overwrite the original). An app signed with a changed ID can also pass signing and then fail at install time as \"integrity could not be verified\" (uncertain — depends on the profile type, not verified)."
      },
      "causes": {
        "zh": [
          "签名时手动改了 Bundle ID，改成了描述文件不允许的值。",
          "描述文件绑定的是固定 App ID，而 IPA 的 Bundle ID 与它不同。",
          "覆盖更新时换了 Bundle ID——应用会作为全新应用安装，Wi-Fi 预设、聊天记录等应用内数据不延续（站点在线签名口径；个别项目如 CarWithin 的 README 也明确要求覆盖更新沿用原 Bundle ID）。"
        ],
        "en": [
          "The bundle ID was changed manually during signing, to a value the profile does not allow.",
          "The profile is bound to a single fixed App ID, and the IPA's bundle ID is different.",
          "The bundle ID was changed for an overwrite update: the app then installs as a brand-new app, and in-app data such as Wi-Fi presets or chat history does not carry over (site online-signing behavior; some projects such as CarWithin state in their README that updates must keep the original bundle ID)."
        ]
      },
      "diagnosis": {
        "zh": [
          "在签名工具里核对描述文件的 App ID：是通配形式（如 com.example.*）还是固定单一值；要签的 Bundle ID 必须落在允许范围内。",
          "回想（或查看工具历史）是否手动改过标识符字段。",
          "覆盖安装场景下，对比新旧两个 IPA 的 Bundle ID 是否一致。"
        ],
        "en": [
          "In the signing tool, check the profile's App ID: is it a wildcard (such as com.example.*) or a single fixed value? The bundle ID you sign must fall inside the allowed range.",
          "Recall (or check the tool's history) whether the identifier field was edited by hand.",
          "For overwrite installs, compare the bundle IDs of the old and the new IPA."
        ]
      },
      "freeFix": {
        "zh": [
          "恢复原始 Bundle ID 重新签名（站点词典口径：「请恢复原值或更换匹配的描述文件」）。",
          "使用在线签名页时保持页面自动填好的 Bundle ID，不手动修改。",
          "免费 Apple 账户自签路径同样适用：保持原始标识符即可，无需换证书。"
        ],
        "en": [
          "Restore the original bundle ID and sign again (site dictionary: \"restore the original value or switch to a matching profile\").",
          "On the online signing page, keep the automatically filled bundle ID instead of editing it.",
          "The free Apple account signing path applies here too: keep the original identifier and no new certificate is needed."
        ]
      },
      "newCertificate": {
        "zh": "必须使用某个 Bundle ID、而它落在当前描述文件允许范围之外时，需要换一张描述文件覆盖该 App ID 的证书；IPAFuse 交付的是与订单配套的一对文件，请联系客服确认。",
        "en": "Only when a specific bundle ID must be used and it falls outside the current profile's allowed range: you then need a certificate whose profile covers that App ID. IPAFuse delivers the pair of files matched to the order — confirm with support."
      },
      "verifiedIosVersions": [],
      "verifiedNote": {
        "zh": "尚未验证。",
        "en": "Not yet verified on a real device."
      }
    },
    "sources": [
      {
        "title": "Apple Developer: TN3125 Inside Code Signing: Provisioning Profiles",
        "url": "https://developer.apple.com/documentation/technotes/tn3125-inside-code-signing-provisioning-profiles"
      }
    ],
    "relatedHelp": [
      "integrity-could-not-be-verified",
      "p12-mobileprovision-explained"
    ],
    "helpLinks": {
      "zh": [
        "https://ipafuse.com/zh/help/integrity-could-not-be-verified",
        "https://ipafuse.com/zh/help/p12-mobileprovision-explained"
      ],
      "en": [
        "https://ipafuse.com/en/help/integrity-could-not-be-verified",
        "https://ipafuse.com/en/help/p12-mobileprovision-explained"
      ]
    }
  },
  {
    "slug": "device-not-registered",
    "group": "profile",
    "title": {
      "zh": "设备 UDID 不在描述文件里（未登记）怎么判断？",
      "en": "The device UDID is not registered in the provisioning profile"
    },
    "symptom": {
      "zh": "第一次安装就失败（无法安装/无法验证其完整性），且只有这一台设备装不上。",
      "en": "The very first install fails (unable to install / integrity error), and only this one device fails."
    },
    "keywords": [
      "udid",
      "设备未登记",
      "udid不在描述文件",
      "device not registered",
      "udid not in profile",
      "udid填错",
      "序列号",
      "imei"
    ],
    "detail": {
      "symptom": {
        "zh": "第一次安装就失败，常见提示为「无法安装」/「无法验证其完整性」；部分工具会直接提示描述文件不包含这台设备（提示形式因工具而异，未实测）。特征：已登记的设备正常，只有这一台装不上。",
        "en": "The very first install fails, usually with \"Unable to Install\" or the integrity error; some tools say directly that the profile does not include this device (wording varies by tool, not verified). The telltale sign: devices that are registered work, and only this one device fails."
      },
      "causes": {
        "zh": [
          "下单时填错了 UDID——误填了序列号或 IMEI（三者位置接近但完全不同，UDID 较新设备为 25 位、中间一个连字符）。",
          "UDID 复制不完整，或带了多余的空格/少了连字符。",
          "用旧设备的证书装到新设备上（证书只覆盖登记的那一台）。",
          "中途换过设备。"
        ],
        "en": [
          "The wrong UDID was entered at purchase — a serial number or IMEI by mistake (the identifiers sit near each other on the device but are completely different; on current devices the UDID is 25 characters with one hyphen).",
          "The UDID was copied incompletely, or picked up extra spaces / lost its hyphen.",
          "A certificate bought for an old device is used on a new one (the certificate covers only the registered device).",
          "The device was switched midway."
        ]
      },
      "diagnosis": {
        "zh": [
          "在这台设备上用 Mac「访达」或 Safari 的获取 UDID 页面读出完整 UDID（含连字符），与订单登记值逐位对比（站点帮助文章给出的核对方法）。",
          "打不开时不要凭记忆核对：复制粘贴对比，不要手动重输。"
        ],
        "en": [
          "On this device, read the full UDID (including the hyphen) with Finder on a Mac or a Safari UDID capture page, then compare it digit by digit with the order's registered value (the method from the site help article).",
          "Do not compare from memory: copy and paste instead of retyping."
        ]
      },
      "freeFix": {
        "zh": [
          "免费 Apple 账户的自签路径不需要登记 UDID，可先用它确认设备本身没有问题。",
          "免费 iOS 侧载流程无法绕过 UDID 校验；未登记的设备上免费方案与付费方案都会失败，差异只在获取方式。"
        ],
        "en": [
          "The free Apple account signing path needs no UDID registration, so it can confirm the device itself is fine.",
          "No free iOS sideload path bypasses the UDID check: on an unregistered device, free and paid signing fail alike; the difference is only in how the files are obtained."
        ]
      },
      "newCertificate": {
        "zh": "是。付费证书登记后 UDID 不能更改、不能转移到另一台设备（站点 FAQ 口径：「证书只覆盖下单登记的那一台设备，无法转移」）。需要联系客服按退款/补发流程，为新设备重新获取证书。",
        "en": "Yes. After registration a paid certificate cannot change its UDID or move to another device (site FAQ: \"the certificate covers only the device registered at purchase and cannot be transferred\"). Contact support through the refund/reissue process to get a certificate for the new device."
      },
      "verifiedIosVersions": [],
      "verifiedNote": {
        "zh": "尚未验证。",
        "en": "Not yet verified on a real device."
      }
    },
    "sources": [
      {
        "title": "Apple Developer: Locating Device Identifiers",
        "url": "https://developer.apple.com/documentation/xcode/locating-device-identifiers"
      },
      {
        "title": "Apple Support: Find the serial number or IMEI on your iPhone, iPad, iPod touch",
        "url": "https://support.apple.com/en-us/108037"
      }
    ],
    "relatedHelp": [
      "get-udid-iphone",
      "udid-vs-serial-number-imei",
      "ios-certificate-multiple-devices"
    ],
    "helpLinks": {
      "zh": [
        "https://ipafuse.com/zh/help/get-udid-iphone",
        "https://ipafuse.com/zh/help/udid-vs-serial-number-imei",
        "https://ipafuse.com/zh/help/ios-certificate-multiple-devices"
      ],
      "en": [
        "https://ipafuse.com/en/help/get-udid-iphone",
        "https://ipafuse.com/en/help/udid-vs-serial-number-imei",
        "https://ipafuse.com/en/help/ios-certificate-multiple-devices"
      ]
    }
  }
];
