fn main() {
    std::process::exit(opendive_client_core::runner::main(
        opendive_windows::CLIENT_NAME,
        opendive_windows::real_backends,
    ));
}
