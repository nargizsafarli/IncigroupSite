<?php
/** İNCİ BAROCCO — Roundcube brand config */
$config = [];

$config['product_name'] = 'İNCİ BAROCCO Mail';
$config['support_url'] = 'https://www.instagram.com/inci_barocco_design';
$config['skin'] = 'elastic';
$config['skin_logo'] = null;
$config['language'] = 'az_AZ';
$config['prefer_html'] = true;
$config['show_images'] = 0;
$config['htmleditor'] = 1;
$config['draft_autosave'] = 60;
$config['preview_pane'] = true;
$config['login_autocomplete'] = 2;
$config['ip_check'] = false;
$config['des_key'] = getenv('ROUNDCUBE_DES_KEY') ?: 'inci-barocco-change-me-32b!!';
$config['plugins'] = ['archive', 'zipdownload', 'managesieve', 'newmail_notifier'];
$config['mime_types'] = '/etc/mime.types';

/* IMAP / SMTP — Railway daxili host və ya public mail host */
$config['default_host'] = getenv('ROUNDCUBEMAIL_DEFAULT_HOST') ?: 'tls://mail';
$config['default_port'] = (int)(getenv('ROUNDCUBEMAIL_DEFAULT_PORT') ?: 993);
$config['smtp_server'] = getenv('ROUNDCUBEMAIL_SMTP_SERVER') ?: 'tls://mail';
$config['smtp_port'] = (int)(getenv('ROUNDCUBEMAIL_SMTP_PORT') ?: 587);
$config['smtp_user'] = '%u';
$config['smtp_pass'] = '%p';
$config['smtp_conn_options'] = [
  'ssl' => [
    'verify_peer' => false,
    'verify_peer_name' => false,
  ],
];
$config['imap_conn_options'] = [
  'ssl' => [
    'verify_peer' => false,
    'verify_peer_name' => false,
  ],
];

$config['create_default_folders'] = true;
$config['protect_default_folders'] = true;
$config['identities_level'] = 0;
$config['max_message_size'] = '25M';
$config['session_lifetime'] = 30;
$config['cipher_method'] = 'AES-256-CBC';
